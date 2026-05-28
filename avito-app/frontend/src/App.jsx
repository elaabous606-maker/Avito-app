import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  
  // Navigation active : 'accueil', 'ajouter', 'inscription', 'connexion'
  const [activeTab, setActiveTab] = useState("accueil");

  // Formulaires Auth
  const [name, setName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Annonces & Filtres
  const [annonces, setAnnonces] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [publisherName, setPublisherName] = useState("");
  const [file, setFile] = useState(null);

  const [filterCategory, setFilterCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // EDIT STATE
  const [editAnnonce, setEditAnnonce] = useState(null);

  const loadData = () => {
    fetch("http://localhost:8080/api/annonces")
      .then(res => res.json())
      .then(data => setAnnonces(data))
      .catch(err => console.error("Erreur chargement:", err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const register = () => {
    fetch("http://localhost:8080/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email: registerEmail, password: registerPassword })
    })
      .then(res => res.json())
      .then(() => {
        alert("Inscription réussie ! Vous pouvez vous connecter.");
        setActiveTab("connexion");
      });
  };

  const login = () => {
    fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword })
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.id) {
          setUser(data);
          setActiveTab("accueil");
        } else {
          alert("Identifiants invalides");
        }
      });
  };

  const logout = () => {
    setUser(null);
    setActiveTab("accueil");
  };

  // DELETE FUNCTION
  const deleteAnnonce = (id) => {
    fetch(`http://localhost:8080/api/annonces/${id}`, {
      method: "DELETE"
    })
    .then(() => loadData());
  };

  // START EDIT
  const startEdit = (annonce) => {
    setEditAnnonce(annonce);
    setTitle(annonce.title);
    setDescription(annonce.description);
    setPrice(annonce.price);
    setCategory(annonce.category);
    setCity(annonce.city || "");
    setPublisherName(annonce.publisherName || "");
    setActiveTab("ajouter");
  };

  // UPDATE LOGIC (modified addAnnonce)
  const addAnnonce = () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("city", city);
    formData.append("publisherName", publisherName);
    if (file) formData.append("image", file);

    // MODE UPDATE
    if (editAnnonce) {
      fetch(`http://localhost:8080/api/annonces/${editAnnonce.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          description,
          price,
          category,
          city,
          publisherName
        })
      })
      .then(() => {
        loadData();
        setEditAnnonce(null);
        setActiveTab("accueil");
        // Reset form
        setTitle("");
        setDescription("");
        setPrice("");
        setCategory("");
        setCity("");
        setPublisherName("");
        setFile(null);
      });
    } else {
      // CREATE
      fetch("http://localhost:8080/api/annonces", {
        method: "POST",
        body: formData
      })
      .then(() => {
        loadData();
        setActiveTab("accueil");
        // Reset form
        setTitle("");
        setDescription("");
        setPrice("");
        setCategory("");
        setCity("");
        setPublisherName("");
        setFile(null);
      });
    }
  };

  const filterByCategory = () => {
    if (!filterCategory) return loadData();
    fetch(`http://localhost:8080/api/annonces/category/${filterCategory}`)
      .then(res => res.json())
      .then(data => setAnnonces(data));
  };

  const filterByPrice = () => {
    fetch(`http://localhost:8080/api/annonces/price?min=${minPrice}&max=${maxPrice}`)
      .then(res => res.json())
      .then(data => setAnnonces(data));
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#eef7ff] to-[#f5f9fc] text-[#1e293b] antialiased pb-12">
      
      {/* 1. BARRE DE NAVIGATION (NAVBAR) */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tight text-[#38bdf8] flex items-center gap-1 cursor-pointer" onClick={() => setActiveTab("accueil")}>
          Annonces<span className="text-[#0ea5e9]">Pro</span>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <button 
            onClick={() => setActiveTab("accueil")} 
            className={`px-4 py-2 rounded-xl transition ${activeTab === 'accueil' ? 'bg-[#38bdf8] text-white shadow-md shadow-sky-200' : 'hover:text-sky-500'}`}
          >
            Accueil
          </button>
          
          <button 
            onClick={() => user ? setActiveTab("ajouter") : alert("Veuillez vous connecter pour ajouter une annonce")} 
            className={`hover:text-sky-500 transition ${activeTab === 'ajouter' ? 'text-sky-500 font-bold' : ''}`}
          >
            Ajouter
          </button>

          {!user ? (
            <>
              <button onClick={() => setActiveTab("inscription")} className={`hover:text-sky-500 transition ${activeTab === 'inscription' ? 'text-sky-500 font-bold' : ''}`}>Inscription</button>
              <button onClick={() => setActiveTab("connexion")} className={`hover:text-sky-500 transition ${activeTab === 'connexion' ? 'text-sky-500 font-bold' : ''}`}>Connexion</button>
            </>
          ) : (
            <div className="flex items-center gap-4 border-l pl-4 border-slate-200">
              <span className="text-slate-500 font-normal">Bonjour, <strong className="text-slate-700 font-semibold">{user.name}</strong></span>
              <button onClick={logout} className="text-rose-500 hover:text-rose-600 transition">Déconnexion</button>
            </div>
          )}
        </div>
      </nav>

      {/* CONTENU PRINCIPAL SÉPARÉ PAR ONGLETS */}
      <main className="max-w-7xl mx-auto px-6 mt-4">

        {/* --- PAGE D'ACCUEIL VUE DANS L'IMAGE --- */}
        {activeTab === "accueil" && (
          <div className="space-y-12">
            
            {/* HERO SECTION DE L'IMAGE */}
            <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-8 md:p-14 shadow-xs border border-white/40 flex flex-col lg:flex-row gap-10 items-start justify-between relative overflow-hidden">
              
              {/* Côté Gauche */}
              <div className="max-w-2xl space-y-6">
                <h1 className="text-4xl md:text-5xl font-black text-[#0f172a] leading-tight tracking-tight">
                  Explorez des annonces <br />
                  <span className="text-[#38bdf8]">modernes</span>, rapides et élégantes
                </h1>
                <p className="text-slate-500 text-base md:text-lg font-light max-w-xl leading-relaxed">
                  AnnoncesPro est une plateforme de petites annonces pensée pour publier, rechercher et gérer vos offres avec une interface professionnelle, fluide et premium.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => user ? setActiveTab("ajouter") : setActiveTab("connexion")}
                    className="bg-[#38bdf8] text-white px-6 py-3.5 rounded-2xl font-semibold shadow-lg shadow-sky-200 hover:bg-[#0ea5e9] hover:shadow-xl transition-all duration-200 cursor-pointer"
                  >
                    Publier une annonce
                  </button>
                  <a href="#explore" className="border border-sky-100 bg-sky-50/50 text-[#0ea5e9] px-6 py-3.5 rounded-2xl font-semibold hover:bg-sky-50 transition cursor-pointer flex items-center">
                    Recherche avancée
                  </a>
                </div>
              </div>

              {/* Côté Droit ("Pourquoi AnnoncesPro ?") */}
              <div className="bg-[#f8fafc]/60 border border-slate-100 p-6 md:p-8 rounded-3xl max-w-sm w-full space-y-4">
                <h3 className="text-[#38bdf8] font-bold text-lg">Pourquoi AnnoncesPro ?</h3>
                <ul className="space-y-3 text-slate-600 text-sm font-medium">
                  <li className="flex items-center gap-2">🔹 Recherche rapide et filtres pratiques</li>
                  <li className="flex items-center gap-2">🔹 Gestion simple des annonces</li>
                  <li className="flex items-center gap-2">🔹 Interface premium et responsive</li>
                  <li className="flex items-center gap-2">🔹 Publication facile pour chaque utilisateur</li>
                </ul>
              </div>

              {/* Badges de Statistiques en bas */}
              <div className="absolute bottom-0 left-0 right-0 lg:static flex flex-wrap gap-4 mt-4">
                <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-slate-100 min-w-[130px]">
                  <div className="text-[#38bdf8] font-black text-xl">{annonces.length || 4}</div>
                  <div className="text-xs text-slate-400 font-medium">Annonces visibles</div>
                </div>
                <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-slate-100 min-w-[130px]">
                  <div className="text-[#38bdf8] font-black text-xl">4</div>
                  <div className="text-xs text-slate-400 font-medium">Catégories</div>
                </div>
                <div className="bg-white px-5 py-3 rounded-2xl shadow-xs border border-slate-100 min-w-[130px]">
                  <div className="text-[#38bdf8] font-black text-xl">24/7</div>
                  <div className="text-xs text-slate-400 font-medium">Plateforme disponible</div>
                </div>
              </div>

            </div>

            {/* SECTIONS FILTRES & GRID DES ANNONCES */}
            <div id="explore" className="space-y-6 pt-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Découvrir les offres</h2>
                
                {/* Filtres épurés */}
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                  <input 
                    className="bg-white border border-slate-200 text-sm px-4 py-2 rounded-xl focus:outline-sky-400" 
                    placeholder="Catégorie" value={filterCategory} onChange={e => setFilterCategory(e.target.value)} 
                  />
                  <button onClick={filterByCategory} className="bg-[#38bdf8] text-white text-sm px-4 py-2 rounded-xl font-medium hover:bg-sky-500 transition">
                    Rechercher
                  </button>
                  <input 
                    className="bg-white border border-slate-200 text-sm px-3 py-2 rounded-xl w-24 focus:outline-sky-400" 
                    placeholder="Min DH" value={minPrice} onChange={e => setMinPrice(e.target.value)} 
                  />
                  <input 
                    className="bg-white border border-slate-200 text-sm px-3 py-2 rounded-xl w-24 focus:outline-sky-400" 
                    placeholder="Max DH" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} 
                  />
                  <button onClick={filterByPrice} className="bg-slate-800 text-white text-sm px-4 py-2 rounded-xl font-medium hover:bg-slate-900 transition">
                    Filtrer
                  </button>
                </div>
              </div>

              {/* LISTE DES ANNONCES (CARDS STYLE MODERN) */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {annonces.map(a => (
                  <div key={a.id} className="bg-white rounded-[2rem] shadow-xs border border-slate-100 overflow-hidden group hover:shadow-md transition duration-200 flex flex-col justify-between">
                    <div>
                      <div className="relative h-52 bg-slate-100 overflow-hidden">
                        {a.image ? (
                          <img src={`http://localhost:8080/uploads/${a.image}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" alt={a.title} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-300 font-medium">Aucune image</div>
                        )}
                        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-slate-700 text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs">
                          {a.category}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="font-bold text-lg text-slate-800 line-clamp-1">
                          {a.title}
                        </h3>
                        <p className="text-slate-400 text-sm line-clamp-2">
                          {a.description}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          📍 {a.city}
                        </p>
                        <p className="text-xs text-slate-400">
                          Publié par : <span className="font-semibold text-slate-600">
                            {a.publisherName}
                          </span>
                        </p>
                        <div className="pt-1">
                          <span className="text-[#0ea5e9] font-black text-xl">
                            {a.price} DH
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* ACTION BUTTONS (MODIFIER & SUPPRIMER FIDÈLES À L'IMAGE) */}
                    <div className="p-5 pt-0 flex gap-2">
                      {/* MODIFIER */}
                      <button
                        onClick={() => startEdit(a)}
                        className="bg-[#facc15] hover:bg-[#eab308] text-black font-bold text-sm px-5 py-2 rounded-xl transition duration-200 cursor-pointer shadow-xs"
                      >
                        Modifier
                      </button>
                      {/* SUPPRIMER */}
                      <button
                        onClick={() => deleteAnnonce(a.id)}
                        className="bg-[#e11d48] hover:bg-[#be123c] text-white font-bold text-sm px-5 py-2 rounded-xl transition duration-200 cursor-pointer shadow-xs"
                      >
                        Supprimer
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* --- PAGE : CONNEXION --- */}
        {activeTab === "connexion" && (
          <div className="max-w-md mx-auto bg-white p-8 rounded-[2rem] shadow-xs border border-slate-100 mt-10">
            <h2 className="text-2xl font-black text-center mb-6 text-slate-800">Connexion</h2>
            <div className="space-y-4">
              <input className="w-full border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" placeholder="Adresse Email" onChange={e => setLoginEmail(e.target.value)} />
              <input className="w-full border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" type="password" placeholder="Mot de passe" onChange={e => setLoginPassword(e.target.value)} />
              <button onClick={login} className="w-full bg-[#38bdf8] text-white p-3 rounded-xl font-semibold shadow-md shadow-sky-100 hover:bg-sky-500 transition">Se connecter</button>
              <p className="text-xs text-center text-slate-400 pt-2">Pas encore de compte ? <span className="text-sky-500 cursor-pointer font-medium" onClick={() => setActiveTab("inscription")}>S'inscrire</span></p>
            </div>
          </div>
        )}

        {/* --- PAGE : INSCRIPTION --- */}
        {activeTab === "inscription" && (
          <div className="max-w-md mx-auto bg-white p-8 rounded-[2rem] shadow-xs border border-slate-100 mt-10">
            <h2 className="text-2xl font-black text-center mb-6 text-slate-800">Créer un compte</h2>
            <div className="space-y-4">
              <input className="w-full border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" placeholder="Nom complet" onChange={e => setName(e.target.value)} />
              <input className="w-full border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" placeholder="Adresse Email" onChange={e => setRegisterEmail(e.target.value)} />
              <input className="w-full border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" type="password" placeholder="Mot de passe" onChange={e => setRegisterPassword(e.target.value)} />
              <button onClick={register} className="w-full bg-slate-800 text-white p-3 rounded-xl font-semibold hover:bg-slate-900 transition">S'inscrire</button>
              <p className="text-xs text-center text-slate-400 pt-2">Déjà inscrit ? <span className="text-sky-500 cursor-pointer font-medium" onClick={() => setActiveTab("connexion")}>Se connecter</span></p>
            </div>
          </div>
        )}

        {/* --- PAGE : AJOUTER ANNONCE --- */}
        {activeTab === "ajouter" && (
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-[2rem] shadow-xs border border-slate-100 mt-6">
            <h2 className="text-2xl font-black text-slate-800 mb-6">{editAnnonce ? "Modifier l'annonce" : "Déposer une annonce"}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 pl-1">Titre de l'annonce</label>
                <input className="border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" placeholder="Ex: iPhone 14 Pro Max..." value={title} onChange={e => setTitle(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 pl-1">Description</label>
                <textarea rows="3" className="border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm resize-none" placeholder="Décrivez votre produit..." value={description} onChange={e => setDescription(e.target.value)}></textarea>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 pl-1">Prix (DH)</label>
                <input className="border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" placeholder="Prix" value={price} onChange={e => setPrice(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 pl-1">Catégorie</label>
                <input className="border border-slate-200 p-3 rounded-xl focus:outline-sky-400 text-sm" placeholder="Ex: Téléphones, Voitures..." value={category} onChange={e => setCategory(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 pl-1">Ville</label>
                <input
                  className="border border-slate-200 p-3 rounded-xl text-sm"
                  placeholder="Ex: Casablanca, Rabat..."
                  value={city}
                  onChange={e => setCity(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 pl-1">
                  Votre nom
                </label>
                <input
                  className="border border-slate-200 p-3 rounded-xl text-sm"
                  placeholder="Ex: Ayman Zoubir"
                  value={publisherName}
                  onChange={e => setPublisherName(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 pl-1">Photo du produit</label>
                <input className="border border-slate-200 p-3 rounded-xl text-sm file:mr-4 file:py-1 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-sky-600 hover:file:bg-sky-100" type="file" onChange={e => setFile(e.target.files[0])} />
              </div>
            </div>
            <button onClick={addAnnonce} className="mt-6 bg-[#38bdf8] text-white px-8 py-3 rounded-xl font-semibold shadow-md shadow-sky-100 hover:bg-sky-500 transition">
              {editAnnonce ? "Modifier annonce" : "Publier maintenant"}
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;