/* Keyless historical county context from the U.S. Census Bureau's public TIGER service.
   POP100/HU100 are 2020 decennial counts. AREALAND is square meters.
   This adapter does not request ACS estimates, property values, rents, or income. */
(()=>{
  'use strict';
  const BASE='https://tigerweb.geo.census.gov/arcgis/rest/services/Census2020/State_County/MapServer/1';
  const SQ_METERS_PER_SQ_MILE=2589988.110336;
  const COUNTIES={ATLANTIC:'001',BERGEN:'003',BURLINGTON:'005',CAMDEN:'007','CAPE MAY':'009',CUMBERLAND:'011',ESSEX:'013',GLOUCESTER:'015',HUDSON:'017',HUNTERDON:'019',MERCER:'021',MIDDLESEX:'023',MONMOUTH:'025',MORRIS:'027',OCEAN:'029',PASSAIC:'031',SALEM:'033',SOMERSET:'035',SUSSEX:'037',UNION:'039',WARREN:'041'};
  let serial=0,activeController=null;
  const el=id=>document.getElementById(id);
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const copy=value=>value==null?null:JSON.parse(JSON.stringify(value));
  const number=value=>value===null||value===undefined||value===''?null:Number.isFinite(Number(value))&&Number(value)>=0?Number(value):null;
  const county=()=>String(field(attrs(state.parcel),'COUNTY')||'').toUpperCase().replace(/\s+COUNTY\s*$/,'').trim();
  const fmt=(value,decimals=0)=>value===null||value===undefined?'Unavailable':Number(value).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:decimals});
  function render(){
    const box=el('marketContext');if(!box)return;
    const c=state.marketContext;
    if(!state.parcel){box.className='v2-empty';box.textContent='Select a parcel to retrieve its county profile.';return;}
    if(!c){box.className='v2-empty';box.textContent='Run the site analysis or refresh to retrieve historical county context.';return;}
    if(c.error){box.className='v2-empty';box.textContent=c.error+' Add site-specific market evidence in the Evidence tab.';return;}
    if(c.kind!=='census2020'||!Array.isArray(c.rows)){box.className='v2-empty';box.textContent='Refresh to retrieve a source-linked 2020 Census county profile.';return;}
    box.className='';
    box.innerHTML=`<div class="sectionlabel">${escape(c.scope)} · 2020 Census</div><div class="brief-facts">${c.rows.map(row=>`<div><small>${escape(row.label)}</small><b>${escape(fmt(row.value,row.unit==='sq mi'?1:0))}${row.value!=null&&row.unit==='sq mi'?' sq mi':''}</b>${row.unit==='people / sq mi'?'<small>people per land sq mi</small>':''}</div>`).join('')}</div><p class="mini-source">Historical 2020 population and housing counts. Density is calculated from county land area.<br>County context only; these figures do not establish current demand, comparable sales, rents or project revenue. <a href="${escape(c.url)}" target="_blank" rel="noopener noreferrer">Census source data</a></p>`;
  }
  async function load(silent=false){
    const token=++serial;
    if(activeController)activeController.abort();
    activeController=null;
    const selected=state.parcel,button=el('loadMarket'),box=el('marketContext');
    if(!selected){if(button)button.disabled=false;render();if(!silent&&typeof toast==='function')toast('Select a site first.');return null;}
    const name=county(),code=COUNTIES[name];
    if(!code){state.marketContext={kind:'census2020',year:2020,error:'The parcel record did not identify a supported New Jersey county.',rows:[]};if(button)button.disabled=false;render();return copy(state.marketContext);}
    const params=new URLSearchParams({f:'json',where:`STATE = '34' AND COUNTY = '${code}'`,outFields:'GEOID,STATE,COUNTY,NAME,BASENAME,POP100,HU100,AREALAND',returnGeometry:'false',resultRecordCount:'2'});
    const url=BASE+'/query?'+params.toString(),controller=new AbortController();activeController=controller;
    const timer=setTimeout(()=>controller.abort(),18000);
    if(button)button.disabled=true;
    if(box){box.className='v2-empty';box.textContent='Retrieving the 2020 Census county profile…';}
    const current=()=>token===serial&&state.parcel===selected;
    try{
      const response=await fetch(url,{signal:controller.signal,credentials:'omit'});
      if(!response.ok)throw new Error('HTTP '+response.status);
      const data=await response.json();
      if(data.error)throw new Error(data.error.message||'Census service error');
      if(!Array.isArray(data.features)||data.features.length!==1)throw new Error('No unique county record returned');
      const a=data.features[0].attributes||{};
      if(String(a.STATE)!=='34'||String(a.COUNTY).padStart(3,'0')!==code)throw new Error('Returned geography did not match the selected county');
      const population=number(a.POP100),housing=number(a.HU100),area=number(a.AREALAND),sqmi=area!==null&&area>0?area/SQ_METERS_PER_SQ_MILE:null,density=population!==null&&sqmi!==null?population/sqmi:null;
      if(population===null&&housing===null&&sqmi===null)throw new Error('The county record contained no usable counts or area');
      if(!current())return null;
      const scope=String(a.NAME||a.BASENAME||name)+(String(a.NAME||'').includes('New Jersey')?'':', New Jersey');
      state.marketContext={kind:'census2020',scope,year:2020,url,retrieved:new Date().toISOString(),countyCode:code,boundaryVintage:'2020-01-01',rows:[{label:'Population',value:population,unit:'people'},{label:'Housing units',value:housing,unit:'units'},{label:'Population density',value:density,unit:'people / sq mi'},{label:'Land area',value:sqmi,unit:'sq mi'}],values:{POP100:population,HU100:housing,AREALAND:area,LAND_SQMI:sqmi,POP_DENSITY:density},notes:'2020 decennial counts; county land area in square meters. Density is calculated as population divided by land area in square miles. Historical county context, not a market forecast.'};
      if(typeof addSource==='function')addSource('U.S. Census Bureau — 2020 county profile',url,'Returned',`${scope}: 2020 decennial population and housing counts; January 1, 2020 county geography. Population density calculated from land area. Historical context, not current market demand.`);
      if(state.done&&typeof save==='function')save();
      return copy(state.marketContext);
    }catch(error){
      if(!current())return null;
      const reason=error.name==='AbortError'?'request timed out':String(error.message||'request failed');
      state.marketContext={kind:'census2020',scope:name+' County, New Jersey',year:2020,url,retrieved:new Date().toISOString(),countyCode:code,rows:[],error:'Historical county context is unavailable: '+reason+'.'};
      if(typeof addSource==='function')addSource('U.S. Census Bureau — 2020 county profile',url,'Unavailable',reason+'. County context remains unresolved.');
      if(state.done&&typeof save==='function')save();
      return copy(state.marketContext);
    }finally{
      clearTimeout(timer);
      if(token===serial){activeController=null;if(button)button.disabled=false;render();}
    }
  }
  window.TerrascopeMarket={load,get:()=>copy(state.marketContext||null),render};
  if(el('loadMarket'))el('loadMarket').onclick=()=>load(false);
  render();
})();
