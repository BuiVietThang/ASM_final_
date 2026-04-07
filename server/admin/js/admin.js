// ============================================
// ADMIN PANEL - VIET THANG REAL ESTATE
// JavaScript riêng biệt, không dùng chung với user
// ============================================

const API_URL = window.location.origin;
let token = localStorage.getItem("admin_token");
let currentUser = null;

if (!token) {
  window.location.href = "/admin/index.html";
}

try {
  currentUser = JSON.parse(localStorage.getItem("admin_user"));
  if (currentUser) {
    document.getElementById("userName").textContent =
      currentUser.fullName || "Admin";
    document.getElementById("userAvatar").textContent = (
      currentUser.fullName || "A"
    )
      .charAt(0)
      .toUpperCase();
  }
} catch (e) {}

// API call helper
async function apiCall(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (response.status === 401) {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    window.location.href = "/admin/index.html";
    throw new Error("Unauthorized");
  }

  return response;
}

// Escape HTML
function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/[&<>]/g, function (m) {
    if (m === "&") return "&amp;";
    if (m === "<") return "&lt;";
    if (m === ">") return "&gt;";
    return m;
  });
}

// Close modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Logout
function logout() {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("admin_user");
  window.location.href = "/admin/index.html";
}

// ========== LOAD DASHBOARD ==========
async function loadDashboard() {
  try {
    document.getElementById("contentArea").innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p>Loading dashboard...</p>
            </div>
        `;

    const [propsRes, articlesRes, contactsRes] = await Promise.all([
      apiCall("/api/properties?limit=1000"),
      apiCall("/api/articles"),
      apiCall("/api/contact"),
    ]);

    const properties = await propsRes.json();
    const articles = await articlesRes.json();
    const contacts = await contactsRes.json();

    const totalProperties = properties.total || properties.data?.length || 0;
    const totalArticles = articles.total || articles.data?.length || 0;
    const pendingContacts = Array.isArray(contacts)
      ? contacts.filter((c) => c.status === "pending").length
      : 0;
    const featuredProperties = (properties.data || properties).filter(
      (p) => p.featured
    ).length;

    const recentProperties = (properties.data || properties).slice(0, 5);

    const html = `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">🏠</div>
                    <div class="stat-title">Total Properties</div>
                    <div class="stat-value">${totalProperties}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-title">Featured</div>
                    <div class="stat-value">${featuredProperties}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📰</div>
                    <div class="stat-title">Articles</div>
                    <div class="stat-value">${totalArticles}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">📞</div>
                    <div class="stat-title">Pending Contacts</div>
                    <div class="stat-value">${pendingContacts}</div>
                </div>
            </div>

            <div class="table-container">
                <div class="table-header">
                    <h3>Recent Properties</h3>
                    <button class="add-btn" onclick="loadPage('properties')">➕ Manage</button>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Location</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${recentProperties
                          .map(
                            (prop) => `
                            <tr>
                                <td>${prop.id}</td>
                                <td><strong>${escapeHtml(
                                  prop.title
                                )}</strong></td>
                                <td>${prop.price}</td>
                                <td>${escapeHtml(prop.location)}</td>
                                <td><span class="status-badge ${
                                  prop.featured
                                    ? "status-completed"
                                    : "status-pending"
                                }">${
                              prop.featured ? "Featured" : "Normal"
                            }</span></td>
                            </tr>
                        `
                          )
                          .join("")}
                        ${
                          recentProperties.length === 0
                            ? '<tr><td colspan="5" style="text-align: center;">No properties found</td></tr>'
                            : ""
                        }
                    </tbody>
                </table>
            </div>
        `;

    document.getElementById("contentArea").innerHTML = html;
  } catch (error) {
    console.error("Failed to load dashboard", error);
    document.getElementById("contentArea").innerHTML =
      '<div class="loading">Error loading dashboard</div>';
  }
}

// ========== LOAD PROPERTIES ==========
let allProperties = [];

async function loadProperties() {
  try {
    document.getElementById("contentArea").innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p>Loading properties...</p>
            </div>
        `;

    const response = await apiCall("/api/properties?limit=1000");
    const data = await response.json();
    allProperties = data.data || data;

    const html = `
            <div class="search-bar">
                <input type="text" id="searchInput" class="search-input" placeholder="Search by title or location..." onkeyup="filterProperties()">
                <button class="search-btn" onclick="filterProperties()">🔍 Search</button>
                <button class="add-btn" onclick="showPropertyModal()">➕ Add New Property</button>
            </div>
            
            <div class="table-container">
                <div class="table-header">
                    <h3>All Properties (${allProperties.length})</h3>
                </div>
                <div style="overflow-x: auto;">
                    <table id="propertiesTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Location</th>
                                <th>Type</th>
                                <th>Featured</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="propertiesTableBody">
                            ${allProperties
                              .map(
                                (prop) => `
                                <tr data-title="${escapeHtml(
                                  prop.title
                                ).toLowerCase()}" data-location="${escapeHtml(
                                  prop.location
                                ).toLowerCase()}">
                                    <td>${prop.id}</td>
                                    <td><img src="${
                                      prop.image
                                    }" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;" onerror="this.src='https://picsum.photos/seed/placeholder/50/50'"></td>
                                    <td><strong>${escapeHtml(
                                      prop.title
                                    )}</strong></td>
                                    <td>${prop.price}</td>
                                    <td>${escapeHtml(prop.location)}</td>
                                    <td>${prop.type}</td>
                                    <td>
                                        <button class="action-btn ${
                                          prop.featured
                                            ? "btn-approve"
                                            : "btn-edit"
                                        }" onclick="toggleFeatured(${
                                  prop.id
                                }, ${!prop.featured})">
                                            ${
                                              prop.featured
                                                ? "⭐ Featured"
                                                : "☆ Set Featured"
                                            }
                                        </button>
                                    </td>
                                    <td>
                                        <button class="action-btn btn-edit" onclick="editProperty(${
                                          prop.id
                                        })">✏️ Edit</button>
                                        <button class="action-btn btn-delete" onclick="deleteProperty(${
                                          prop.id
                                        })">🗑️ Delete</button>
                                    </td>
                                </tr>
                            `
                              )
                              .join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

    document.getElementById("contentArea").innerHTML = html;
  } catch (error) {
    console.error("Failed to load properties", error);
    document.getElementById("contentArea").innerHTML =
      '<div class="loading">Error loading properties</div>';
  }
}

function filterProperties() {
  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const rows = document.querySelectorAll("#propertiesTableBody tr");

  rows.forEach((row) => {
    const title = row.dataset.title || "";
    const location = row.dataset.location || "";
    if (title.includes(searchTerm) || location.includes(searchTerm)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

async function toggleFeatured(id, featured) {
  try {
    const property = allProperties.find((p) => p.id === id);
    if (!property) return;

    const updatedProperty = { ...property, featured };
    await apiCall(`/api/properties/${id}`, {
      method: "PUT",
      body: JSON.stringify(updatedProperty),
    });

    alert(
      featured
        ? "✅ Property marked as featured!"
        : "✅ Property removed from featured"
    );
    loadProperties();
  } catch (error) {
    alert("Failed to update property");
  }
}

function showPropertyModal(property = null) {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  modalTitle.textContent = property
    ? "✏️ Edit Property"
    : "➕ Add New Property";

  modalBody.innerHTML = `
        <form id="propertyForm">
            <div class="form-group">
                <label>Title *</label>
                <input type="text" id="title" required value="${
                  property ? escapeHtml(property.title) : ""
                }" placeholder="Enter property title">
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Price *</label>
                    <input type="text" id="price" required value="${
                      property ? escapeHtml(property.price) : ""
                    }" placeholder="$1,200,000">
                </div>
                <div class="form-group">
                    <label>Location *</label>
                    <input type="text" id="location" required value="${
                      property ? escapeHtml(property.location) : ""
                    }" placeholder="District, City">
                </div>
            </div>
            
            <div class="form-group">
                <label>Image URL *</label>
                <input type="text" id="image" required value="${
                  property ? escapeHtml(property.image) : ""
                }" placeholder="https://picsum.photos/seed/...">
                <div id="imagePreview" class="image-preview" style="display: ${
                  property ? "block" : "none"
                }">
                    ${
                      property
                        ? `<img src="${property.image}" alt="Preview" onerror="this.style.display='none'">`
                        : ""
                    }
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Type</label>
                    <select id="type">
                        <option value="Apartment" ${
                          property && property.type === "Apartment"
                            ? "selected"
                            : ""
                        }>Apartment</option>
                        <option value="Villa" ${
                          property && property.type === "Villa"
                            ? "selected"
                            : ""
                        }>Villa</option>
                        <option value="Land" ${
                          property && property.type === "Land" ? "selected" : ""
                        }>Land</option>
                        <option value="Office" ${
                          property && property.type === "Office"
                            ? "selected"
                            : ""
                        }>Office</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Category *</label>
                    <select id="category" required>
                        <option value="buy" ${
                          property && property.category === "buy"
                            ? "selected"
                            : ""
                        }>Buy & Sell</option>
                        <option value="rent" ${
                          property && property.category === "rent"
                            ? "selected"
                            : ""
                        }>Rent</option>
                        <option value="invest" ${
                          property && property.category === "invest"
                            ? "selected"
                            : ""
                        }>Invest</option>
                    </select>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label>Beds</label>
                    <input type="number" id="beds" value="${
                      property ? property.beds : 0
                    }">
                </div>
                <div class="form-group">
                    <label>Baths</label>
                    <input type="number" id="baths" value="${
                      property ? property.baths : 0
                    }">
                </div>
                <div class="form-group">
                    <label>Area</label>
                    <input type="text" id="area" value="${
                      property ? escapeHtml(property.area) : ""
                    }" placeholder="85m²">
                </div>
            </div>
            
            <div class="form-group">
                <label>Tag (Optional)</label>
                <input type="text" id="tag" value="${
                  property ? escapeHtml(property.tag || "") : ""
                }" placeholder="Featured, New, Hot, Luxury...">
            </div>
            
            <div class="form-group">
                <label>Description</label>
                <textarea id="description" rows="3" placeholder="Detailed description of the property...">${
                  property ? escapeHtml(property.description || "") : ""
                }</textarea>
            </div>
            
            <button type="submit" class="btn-submit">${
              property ? "Update Property" : "Create Property"
            }</button>
        </form>
    `;

  modal.style.display = "flex";

  // Image preview
  const imageInput = document.getElementById("image");
  if (imageInput) {
    imageInput.addEventListener("input", (e) => {
      const preview = document.getElementById("imagePreview");
      if (preview) {
        preview.style.display = "block";
        preview.innerHTML = `<img src="${e.target.value}" alt="Preview" onerror="this.style.display='none'">`;
      }
    });
  }

  document
    .getElementById("propertyForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = {
        title: document.getElementById("title").value,
        price: document.getElementById("price").value,
        location: document.getElementById("location").value,
        image: document.getElementById("image").value,
        type: document.getElementById("type").value,
        category: document.getElementById("category").value,
        beds: parseInt(document.getElementById("beds").value) || 0,
        baths: parseInt(document.getElementById("baths").value) || 0,
        area: document.getElementById("area").value,
        tag: document.getElementById("tag").value || null,
        description: document.getElementById("description").value || null,
        featured: property ? property.featured : false,
      };

      try {
        let response;
        if (property) {
          response = await apiCall(`/api/properties/${property.id}`, {
            method: "PUT",
            body: JSON.stringify(formData),
          });
        } else {
          response = await apiCall("/api/properties", {
            method: "POST",
            body: JSON.stringify(formData),
          });
        }

        if (response.ok) {
          alert(property ? "✅ Property updated!" : "✅ Property created!");
          closeModal();
          loadProperties();
        } else {
          const error = await response.json();
          alert(error.message || "Operation failed");
        }
      } catch (error) {
        alert("Error saving property");
      }
    });
}

async function editProperty(id) {
  try {
    const response = await fetch(`${API_URL}/api/properties/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const property = await response.json();
    showPropertyModal(property);
  } catch (error) {
    alert("Error loading property");
  }
}

async function deleteProperty(id) {
  if (confirm("⚠️ Are you sure you want to delete this property?")) {
    try {
      await apiCall(`/api/properties/${id}`, { method: "DELETE" });
      alert("✅ Property deleted");
      loadProperties();
    } catch (error) {
      alert("Failed to delete property");
    }
  }
}

// ========== LOAD ARTICLES ==========
async function loadArticles() {
  try {
    document.getElementById("contentArea").innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p>Loading articles...</p>
            </div>
        `;

    const response = await apiCall("/api/articles");
    const data = await response.json();
    const articles = data.data || data;

    const html = `
            <div class="table-container">
                <div class="table-header">
                    <h3>Articles (${articles.length})</h3>
                    <button class="add-btn" onclick="showArticleModal()">➕ Add Article</button>
                </div>
                <div style="overflow-x: auto;">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Author</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${articles
                              .map(
                                (article) => `
                                <tr>
                                    <td>${article.id}</td>
                                    <td><img src="${
                                      article.image
                                    }" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;" onerror="this.src='https://picsum.photos/seed/placeholder/50/50'"></td>
                                    <td><strong>${escapeHtml(
                                      article.title
                                    )}</strong></td>
                                    <td>${escapeHtml(article.category)}</td>
                                    <td>${escapeHtml(article.author)}</td>
                                    <td>${article.date}</td>
                                    <td>
                                        <button class="action-btn btn-edit" onclick="editArticle(${
                                          article.id
                                        })">✏️ Edit</button>
                                        <button class="action-btn btn-delete" onclick="deleteArticle(${
                                          article.id
                                        })">🗑️ Delete</button>
                                    </td>
                                </tr>
                            `
                              )
                              .join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

    document.getElementById("contentArea").innerHTML = html;
  } catch (error) {
    console.error("Failed to load articles", error);
    document.getElementById("contentArea").innerHTML =
      '<div class="loading">Error loading articles</div>';
  }
}

function showArticleModal(article = null) {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  modalTitle.textContent = article ? "✏️ Edit Article" : "📝 Add Article";

  modalBody.innerHTML = `
        <form id="articleForm">
            <div class="form-group">
                <label>Title *</label>
                <input type="text" id="title" required value="${
                  article ? escapeHtml(article.title) : ""
                }">
            </div>
            <div class="form-group">
                <label>Content *</label>
                <textarea id="content" rows="8" required>${
                  article ? escapeHtml(article.content) : ""
                }</textarea>
            </div>
            <div class="form-group">
                <label>Image URL *</label>
                <input type="text" id="image" required value="${
                  article ? escapeHtml(article.image) : ""
                }">
                <div id="imagePreview" class="image-preview" style="display: ${
                  article ? "block" : "none"
                }">
                    ${
                      article
                        ? `<img src="${article.image}" alt="Preview" onerror="this.style.display='none'">`
                        : ""
                    }
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Category *</label>
                    <input type="text" id="category" required value="${
                      article ? escapeHtml(article.category) : ""
                    }" placeholder="Market Trends, Investment...">
                </div>
                <div class="form-group">
                    <label>Author</label>
                    <input type="text" id="author" value="${
                      article ? escapeHtml(article.author) : "Admin"
                    }">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Read Time</label>
                    <input type="text" id="readTime" value="${
                      article ? escapeHtml(article.readTime) : "5 mins"
                    }">
                </div>
                <div class="form-group">
                    <label>Date</label>
                    <input type="text" id="date" value="${
                      article
                        ? escapeHtml(article.date)
                        : new Date().toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                    }">
                </div>
            </div>
            <button type="submit" class="btn-submit">${
              article ? "Update Article" : "Create Article"
            }</button>
        </form>
    `;

  modal.style.display = "flex";

  const imageInput = document.getElementById("image");
  if (imageInput) {
    imageInput.addEventListener("input", (e) => {
      const preview = document.getElementById("imagePreview");
      if (preview) {
        preview.style.display = "block";
        preview.innerHTML = `<img src="${e.target.value}" alt="Preview" onerror="this.style.display='none'">`;
      }
    });
  }

  document
    .getElementById("articleForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = {
        title: document.getElementById("title").value,
        content: document.getElementById("content").value,
        image: document.getElementById("image").value,
        category: document.getElementById("category").value,
        author: document.getElementById("author").value,
        readTime: document.getElementById("readTime").value,
        date: document.getElementById("date").value,
        excerpt: document.getElementById("content").value.substring(0, 150),
      };

      try {
        let response;
        if (article) {
          response = await apiCall(`/api/articles/${article.id}`, {
            method: "PUT",
            body: JSON.stringify(formData),
          });
        } else {
          response = await apiCall("/api/articles", {
            method: "POST",
            body: JSON.stringify(formData),
          });
        }

        if (response.ok) {
          alert(article ? "✅ Article updated!" : "✅ Article created!");
          closeModal();
          loadArticles();
        } else {
          const error = await response.json();
          alert(error.message || "Operation failed");
        }
      } catch (error) {
        alert("Error saving article");
      }
    });
}

async function editArticle(id) {
  try {
    const response = await fetch(`${API_URL}/api/articles/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const article = await response.json();
    showArticleModal(article);
  } catch (error) {
    alert("Error loading article");
  }
}

async function deleteArticle(id) {
  if (confirm("⚠️ Are you sure you want to delete this article?")) {
    try {
      await apiCall(`/api/articles/${id}`, { method: "DELETE" });
      alert("✅ Article deleted");
      loadArticles();
    } catch (error) {
      alert("Failed to delete article");
    }
  }
}

// ========== LOAD CONTACTS ==========
let allContacts = [];

async function loadContacts() {
  try {
    document.getElementById("contentArea").innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p>Loading contacts...</p>
            </div>
        `;

    const response = await apiCall("/api/contact");
    allContacts = await response.json();

    const pendingCount = allContacts.filter(
      (c) => c.status === "pending"
    ).length;
    const contactedCount = allContacts.filter(
      (c) => c.status === "contacted"
    ).length;
    const completedCount = allContacts.filter(
      (c) => c.status === "completed"
    ).length;

    const html = `
            <div class="stats-summary">
                <div class="stat-badge pending">
                    <span class="count">${pendingCount}</span>
                    <span class="label">Pending</span>
                </div>
                <div class="stat-badge contacted">
                    <span class="count">${contactedCount}</span>
                    <span class="label">Contacted</span>
                </div>
                <div class="stat-badge completed">
                    <span class="count">${completedCount}</span>
                    <span class="label">Completed</span>
                </div>
            </div>
            
            <div class="search-bar">
                <input type="text" id="searchInput" class="search-input" placeholder="Search by name, phone, email..." onkeyup="filterContactsTable()">
                <button class="search-btn" onclick="filterContactsTable()">🔍 Search</button>
            </div>
            
            <div class="table-container">
                <div class="table-header">
                    <h3>Contact Requests (${allContacts.length})</h3>
                </div>
                <div style="overflow-x: auto;">
                    <table id="contactsTable">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Interest</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="contactsTableBody">
                            ${allContacts
                              .map(
                                (contact) => `
                                <tr data-name="${escapeHtml(
                                  contact.fullName
                                ).toLowerCase()}" data-phone="${escapeHtml(
                                  contact.phone
                                )}" data-email="${escapeHtml(
                                  contact.email || ""
                                ).toLowerCase()}">
                                    <td>${contact.id}</td>
                                    <td><strong>${escapeHtml(
                                      contact.fullName
                                    )}</strong></td>
                                    <td>${escapeHtml(contact.phone)}</td>
                                    <td>${escapeHtml(contact.email || "-")}</td>
                                    <td>${escapeHtml(
                                      contact.interest || "-"
                                    )}</td>
                                    <td style="max-width: 200px;">${escapeHtml(
                                      contact.message.substring(0, 50)
                                    )}...</td>
                                    <td><span class="status-badge status-${
                                      contact.status
                                    }">${contact.status}</span></td>
                                    <td>${new Date(
                                      contact.created_at
                                    ).toLocaleDateString()}</td>
                                    <td>
                                        <select class="action-btn" onchange="updateContactStatus(${
                                          contact.id
                                        }, this.value)" style="padding: 6px; background: rgba(0,0,0,0.3);">
                                            <option value="pending" ${
                                              contact.status === "pending"
                                                ? "selected"
                                                : ""
                                            }>📋 Pending</option>
                                            <option value="contacted" ${
                                              contact.status === "contacted"
                                                ? "selected"
                                                : ""
                                            }>📞 Contacted</option>
                                            <option value="completed" ${
                                              contact.status === "completed"
                                                ? "selected"
                                                : ""
                                            }>✅ Completed</option>
                                        </select>
                                    </td>
                                </tr>
                            `
                              )
                              .join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

    document.getElementById("contentArea").innerHTML = html;
  } catch (error) {
    console.error("Failed to load contacts", error);
    document.getElementById("contentArea").innerHTML =
      '<div class="loading">Error loading contacts</div>';
  }
}

function filterContactsTable() {
  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const rows = document.querySelectorAll("#contactsTableBody tr");

  rows.forEach((row) => {
    const name = row.dataset.name || "";
    const phone = row.dataset.phone || "";
    const email = row.dataset.email || "";
    if (
      name.includes(searchTerm) ||
      phone.includes(searchTerm) ||
      email.includes(searchTerm)
    ) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

async function updateContactStatus(id, status) {
  try {
    await apiCall("/api/contact/status", {
      method: "PUT",
      body: JSON.stringify({ id, status }),
    });
    loadContacts();
  } catch (error) {
    alert("Failed to update status");
  }
}

// ========== LOAD USERS ==========
async function loadUsers() {
  try {
    document.getElementById("contentArea").innerHTML = `
            <div class="loading">
                <div class="loading-spinner"></div>
                <p>Loading user profile...</p>
            </div>
        `;

    const response = await fetch(`${API_URL}/api/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const user = await response.json();

    const roleClass =
      user.role === "admin"
        ? "status-completed"
        : user.role === "agent"
        ? "status-contacted"
        : "status-pending";
    const roleName =
      user.role === "admin"
        ? "Administrator"
        : user.role === "agent"
        ? "Real Estate Agent"
        : "Buyer/Investor";

    const html = `
            <div class="table-container">
                <div class="table-header">
                    <h3>User Profile</h3>
                </div>
                <div style="padding: 24px;">
                    <div style="display: flex; gap: 24px; flex-wrap: wrap; margin-bottom: 24px;">
                        <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #f97316, #ea580c); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: bold;">
                            ${(user.fullName || "A").charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 style="font-size: 24px; margin-bottom: 8px;">${escapeHtml(
                              user.fullName || "Administrator"
                            )}</h2>
                            <p><span class="status-badge ${roleClass}">${roleName}</span></p>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>📧 Email</label>
                            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 12px;">${escapeHtml(
                              user.email || "-"
                            )}</div>
                        </div>
                        <div class="form-group">
                            <label>📞 Phone</label>
                            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 12px;">${escapeHtml(
                              user.phone || "-"
                            )}</div>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label>📅 Joined Date</label>
                            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 12px;">${
                              user.created_at
                                ? new Date(user.created_at).toLocaleDateString()
                                : "-"
                            }</div>
                        </div>
                        <div class="form-group">
                            <label>🆔 User ID</label>
                            <div style="background: rgba(0,0,0,0.3); padding: 12px; border-radius: 12px;">#${
                              user.id || "-"
                            }</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

    document.getElementById("contentArea").innerHTML = html;
  } catch (error) {
    console.error("Failed to load users", error);
    document.getElementById("contentArea").innerHTML =
      '<div class="loading">Error loading user profile</div>';
  }
}

// ========== PAGE NAVIGATION ==========
function loadPage(page) {
  document
    .querySelectorAll(".nav-item")
    .forEach((nav) => nav.classList.remove("active"));
  document
    .querySelector(`.nav-item[data-page="${page}"]`)
    .classList.add("active");

  let title = "";
  switch (page) {
    case "dashboard":
      title = "Dashboard";
      loadDashboard();
      break;
    case "properties":
      title = "Properties Management";
      loadProperties();
      break;
    case "articles":
      title = "Articles Management";
      loadArticles();
      break;
    case "contacts":
      title = "Contact Requests";
      loadContacts();
      break;
    case "users":
      title = "User Profile";
      loadUsers();
      break;
  }
  document.getElementById("pageTitle").textContent = title;
}

// Navigation Event Listeners
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    const page = item.dataset.page;
    loadPage(page);
  });
});

// Initial load
loadPage("dashboard");
