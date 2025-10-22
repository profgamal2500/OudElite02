(function(){
  const API_BASE = '';
  async function fetchJson(url, opts={}){
    try{
      const res = await fetch(url, { headers: { 'Content-Type':'application/json' }, credentials:'same-origin', ...opts });
      if(!res.ok) throw new Error('HTTP '+res.status);
      return await res.json();
    }catch(e){
      console.warn('API error for', url, e.message);
      throw e;
    }
  }
  async function loadQuestions(){
    try{ return await fetchJson('/api/questions'); }catch{ 
      try{ return JSON.parse(localStorage.getItem('questions')||'[]'); }catch{ return []; }
    }
  }
  async function saveQuestions(list){
    try{ await fetchJson('/api/questions', { method:'PUT', body: JSON.stringify(list||[]) }); }
    catch{
      localStorage.setItem('questions', JSON.stringify(list||[]));
    }
  }
  async function loadRewards(){
    try{ return await fetchJson('/api/rewards'); }catch{
      try{ return JSON.parse(localStorage.getItem('rewards')||'[]'); }catch{ return []; }
    }
  }
  async function saveRewards(list){
    try{ await fetchJson('/api/rewards', { method:'PUT', body: JSON.stringify(list||[]) }); }
    catch{
      localStorage.setItem('rewards', JSON.stringify(list||[]));
    }
  }
  window.storage = { loadQuestions, saveQuestions, loadRewards, saveRewards };
})();
