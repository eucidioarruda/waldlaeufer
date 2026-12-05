(function(root){
  'use strict';
  class TeacherControl {
    constructor({fetcher=(...args)=>globalThis.fetch(...args),now=()=>Date.now(),onChange=()=>{},endpoint='https://baue-dein-dorf.baue-dein-dorf.workers.dev/api/fox/config'}={}){
      this.fetcher=fetcher;this.now=now;this.onChange=onChange;this.endpoint=endpoint;
      this.ready=false;this.paused=false;this.failed=false;this.checkedAt=0;this.flight=null;
    }
    get blocked(){return !this.ready||this.paused||this.failed||this.now()-this.checkedAt>8000;}
    async refresh(){
      if(this.flight)return this.flight;
      this.flight=(async()=>{try{
        const reply=await this.fetcher(this.endpoint,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(4000)});
        if(!reply.ok)throw Error('control unavailable');
        const data=await reply.json();if(typeof data.paused!=='boolean')throw Error('invalid control');
        this.paused=data.paused;this.ready=true;this.failed=false;this.checkedAt=this.now();
      }catch(error){if(!this.failed)console.warn('Lehrkraft-Verbindung:',error.message);this.failed=true;}finally{this.onChange(this);this.flight=null;}})();
      return this.flight;
    }
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={TeacherControl};
  else root.TeacherControl=TeacherControl;
})(typeof window!=='undefined'?window:globalThis);
