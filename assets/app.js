function $(id){ return document.getElementById(id); }

function formatDate(iso){
  const [y,m,d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function getQueryParam(name){
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function renderHome(){
  const wrap = $("posts");
  const q = $("search");
  const counter = $("counter");

  if(!wrap) return;

  const sorted = [...POSTS].sort((a,b) => (a.date < b.date ? 1 : -1));

  function draw(list){
    wrap.innerHTML = list.map(p => `
      <a class="post card" href="post.html?id=${encodeURIComponent(p.id)}">
        <h3>${p.title}</h3>
        <p class="muted">${formatDate(p.date)} • ${p.tags.map(t => `#${t}`).join(" ")}</p>
        <p>${p.excerpt}</p>
      </a>
    `).join("");

    if(counter){
      counter.textContent = `${list.length} άρθρα`;
    }
  }

  draw(sorted);

  if(q){
    q.addEventListener("input", () => {
      const term = q.value.trim().toLowerCase();
      if(!term){ draw(sorted); return; }

      const filtered = sorted.filter(p => {
        const hay = `${p.title} ${p.excerpt} ${p.tags.join(" ")} ${p.content}`.toLowerCase();
        return hay.includes(term);
      });

      draw(filtered);
    });
  }
}

function renderPost(){
  const holder = $("article");
  if(!holder) return;

  const id = getQueryParam("id");
  const post = POSTS.find(p => p.id === id);

  if(!post){
    holder.innerHTML = `
      <h1>Το άρθρο δεν βρέθηκε</h1>
      <p class="muted">Γύρνα στην αρχική και δοκίμασε άλλο άρθρο.</p>
    `;
    return;
  }

  document.title = `${post.title} , Digital Pulse Lab`;
  holder.innerHTML = post.content;

  const pageUrl = window.location.href;

  const copyBtn = $("copyLink");
  if(copyBtn){
    copyBtn.addEventListener("click", async () => {
      try{
        await navigator.clipboard.writeText(pageUrl);
        copyBtn.textContent = "Αντιγράφηκε";
        setTimeout(() => copyBtn.textContent = "Αντιγραφή link", 1200);
      }catch(e){
        alert("Δεν έγινε αντιγραφή, κάνε copy από τη γραμμή διεύθυνσης.");
      }
    });
  }

  const ln = $("shareLinkedIn");
  if(ln){
    const share = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
    ln.href = share;
  }
}

renderHome();
renderPost();
