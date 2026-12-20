const photos = [
    {
        id: 1,
        title: "Into the Wild",
        category: "Nature",
        location: "Swiss Alps",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85"
    },
    {
        id: 2,
        title: "Urban Geometry",
        category: "Architecture",
        location: "Modern City",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&q=85"
    },
    {
        id: 3,
        title: "The Open Road",
        category: "Travel",
        location: "Mountain Journey",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=85"
    },
    {
        id: 4,
        title: "Digital Dreams",
        category: "Technology",
        location: "Future Vision",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&q=85"
    },
    {
        id: 5,
        title: "Golden Horizons",
        category: "Nature",
        location: "Sunset Views",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=85"
    },
    {
        id: 6,
        title: "City of Lights",
        category: "Architecture",
        location: "City Streets",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85"
    },
    {
        id: 7,
        title: "Wander Often",
        category: "Travel",
        location: "Beautiful Destinations",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1000&q=85"
    },
    {
        id: 8,
        title: "Creative Workspace",
        category: "Technology",
        location: "Modern Creativity",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=85"
    },
    {
        id: 9,
        title: "Simple Moments",
        category: "Lifestyle",
        location: "Everyday Beauty",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&q=85"
    },
    {
        id: 10,
        title: "Into the Forest",
        category: "Nature",
        location: "Deep Forest",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85"
    },
    {
        id: 11,
        title: "The Art of Design",
        category: "Architecture",
        location: "Modern Architecture",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85"
    },
    {
        id: 12,
        title: "A Quiet Escape",
        category: "Lifestyle",
        location: "Peaceful Living",
        image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=1000&q=85"
    }
];

// DOM ELEMENTS
const galleryGrid = document.getElementById("galleryGrid");
const galleryCount = document.getElementById("galleryCount");
const categories = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const emptyState = document.getElementById("emptyState");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxFav = document.getElementById("lightboxFav");
const downloadImage = document.getElementById("downloadImage");

const toast = document.getElementById("toast");

// APPLICATION STATE
let activeCategory = "All";
let currentPhotos = [];
let currentIndex = 0;
let toastTimer;

let favourites = JSON.parse(
    localStorage.getItem("pixora-favourites") || "[]"
);

// SAVE FAVOURITES
function saveFavourites() {
    localStorage.setItem(
        "pixora-favourites",
        JSON.stringify(favourites)
    );
}

// NOTIFICATION
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// FILTER PHOTOGRAPHS
function getFilteredPhotos() {
    const search = searchInput.value.toLowerCase().trim();

    return photos.filter(photo => {
        const categoryMatch =
            activeCategory === "All" ||
            (activeCategory === "Favourites"
                ? favourites.includes(photo.id)
                : photo.category === activeCategory);

        const searchMatch =
            photo.title.toLowerCase().includes(search) ||
            photo.category.toLowerCase().includes(search) ||
            photo.location.toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });
}

// DISPLAY GALLERY
function renderGallery() {
    const filtered = getFilteredPhotos();

    currentPhotos = filtered;

    galleryGrid.innerHTML = "";

    galleryCount.textContent =
        `${filtered.length} PHOTOGRAPH${filtered.length === 1 ? "" : "S"}`;

    emptyState.classList.toggle("hidden", filtered.length !== 0);

    filtered.forEach((photo, index) => {
        const card = document.createElement("article");
        card.className = "gallery-card";
        card.style.animationDelay = `${Math.min(index * 0.04, 0.4)}s`;

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.title;
        image.loading = "lazy";
        image.addEventListener("error", () => {
            image.alt = "Image currently unavailable";
        });

        const overlay = document.createElement("div");
        overlay.className = "card-overlay";

        const title = document.createElement("h3");
        title.textContent = photo.title;

        const location = document.createElement("p");
        location.textContent = `${photo.category} · ${photo.location}`;

        overlay.append(title, location);

        const favButton = document.createElement("button");
        favButton.className = "fav-btn";
        favButton.setAttribute("aria-label", "Toggle favourite");
        favButton.textContent =
            favourites.includes(photo.id) ? "♥" : "♡";

        favButton.classList.toggle(
            "active",
            favourites.includes(photo.id)
        );

        favButton.addEventListener("click", event => {
            event.stopPropagation();
            toggleFavourite(photo.id);
        });

        
        const collectionButton = document.createElement("button");
        collectionButton.className = "collection-save-btn";
        collectionButton.type = "button";
        collectionButton.textContent = "+";
        collectionButton.title = "Save to a collection";
        collectionButton.setAttribute("aria-label", `Save ${photo.title} to a collection`);

        collectionButton.addEventListener("click", event => {
            event.stopPropagation();
            openSaveToCollection(photo.id);
        });

        card.append(image, overlay, favButton, collectionButton);


        card.addEventListener("click", () => openLightbox(index));

        galleryGrid.appendChild(card);
    });
}

// CATEGORY FILTER
categories.addEventListener("click", event => {
    const button = event.target.closest(".category");

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.toggle("active", btn === button);
    });

    renderGallery();
});

// SEARCH
searchInput.addEventListener("input", renderGallery);

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    renderGallery();
    searchInput.focus();
});

// RESET GALLERY
document.getElementById("resetGallery").addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "All";

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === "All");
    });

    renderGallery();
});

// FAVOURITES
function toggleFavourite(id) {
    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
        showToast("Removed from favourites");
    } else {
        favourites.push(id);
        showToast("Added to favourites ♥");
    }

    saveFavourites();
    renderGallery();

    if (!lightbox.classList.contains("hidden")) {
        updateLightboxFavourite();
    }
}

// LIGHTBOX
function openLightbox(index) {
    currentIndex = index;
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    updateLightbox();
    document.getElementById("closeLightbox").focus();
}

function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
}

function updateLightbox() {
    const photo = currentPhotos[currentIndex];

    if (!photo) return;

    lightboxImage.src = photo.image;
    lightboxImage.alt = photo.title;

    lightboxTitle.textContent = photo.title;
    lightboxCategory.textContent =
        `${photo.category} · ${photo.location}`;

    downloadImage.href = photo.image;
    downloadImage.download = `${photo.title.replace(/\s+/g, "-")}.jpg`;

    updateLightboxFavourite();
}

function updateLightboxFavourite() {
    const photo = currentPhotos[currentIndex];

    if (!photo) return;

    const isFavourite = favourites.includes(photo.id);

    lightboxFav.textContent = isFavourite ? "♥ Saved" : "♡ Favourite";
    lightboxFav.style.color = isFavourite ? "#ff7184" : "white";
}

function nextImage() {
    if (!currentPhotos.length) return;

    currentIndex = (currentIndex + 1) % currentPhotos.length;
    updateLightbox();
}

function previousImage() {
    if (!currentPhotos.length) return;

    currentIndex =
        (currentIndex - 1 + currentPhotos.length) % currentPhotos.length;

    updateLightbox();
}

document.getElementById("closeLightbox")
    .addEventListener("click", closeLightbox);

document.getElementById("nextImage")
    .addEventListener("click", nextImage);

document.getElementById("prevImage")
    .addEventListener("click", previousImage);

lightboxFav.addEventListener("click", () => {
    const photo = currentPhotos[currentIndex];

    if (photo) toggleFavourite(photo.id);
});

// CLOSE LIGHTBOX WHEN CLICKING BACKGROUND
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
});

// KEYBOARD SUPPORT
document.addEventListener("keydown", event => {
    if (lightbox.classList.contains("hidden")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") previousImage();
});

// RANDOM INSPIRATION
document.getElementById("randomBtn").addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * photos.length);

    activeCategory = "All";
    searchInput.value = "";

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === "All");
    });

    renderGallery();

    openLightbox(randomIndex);

    showToast("Your random inspiration is ready!");
});

// THEME SWITCH
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("pixora-theme") === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem(
        "pixora-theme",
        isLight ? "light" : "dark"
    );

    themeToggle.textContent = isLight ? "☾" : "☀";
});

// MOBILE NAVIGATION
document.getElementById("menuToggle").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".nav-links").classList.remove("open");
    });
});

// CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// INITIALIZE APPLICATION
renderGallery();


// =====================================================
// PIXORA COLLECTIONS
// =====================================================

const collectionForm = document.getElementById("collectionForm");
const collectionNameInput = document.getElementById("collectionName");
const collectionsGrid = document.getElementById("collectionsGrid");
const collectionCount = document.getElementById("collectionCount");
const collectionView = document.getElementById("collectionView");
const collectionViewTitle = document.getElementById("collectionViewTitle");
const collectionPhotos = document.getElementById("collectionPhotos");
const closeCollectionView = document.getElementById("closeCollectionView");

let collections = [];
let activeCollectionId = null;
let photoToSaveId = null;

try {
    const saved = JSON.parse(localStorage.getItem("pixora-collections") || "[]");
    collections = Array.isArray(saved) ? saved.filter(item =>
        item && typeof item.id === "string" &&
        typeof item.name === "string" && Array.isArray(item.photoIds)
    ) : [];
} catch (error) {
    collections = [];
}

function saveCollections() {
    localStorage.setItem("pixora-collections", JSON.stringify(collections));
}

function getCollectionPhotos(collection) {
    return collection.photoIds
        .map(id => photos.find(photo => photo.id === Number(id)))
        .filter(Boolean);
}

function createCollection(name) {
    const cleanName = name.trim();

    if (!cleanName) {
        showToast("Enter a collection name.");
        return null;
    }

    if (collections.some(item =>
        item.name.toLowerCase() === cleanName.toLowerCase()
    )) {
        showToast("A collection with this name already exists.");
        return null;
    }

    const collection = {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name: cleanName,
        photoIds: []
    };

    collections.push(collection);
    saveCollections();
    renderCollections();
    return collection;
}

collectionForm.addEventListener("submit", event => {
    event.preventDefault();

    const collection = createCollection(collectionNameInput.value);
    if (!collection) return;

    collectionNameInput.value = "";
    showToast("Collection created successfully.");
});

// Custom save-to-collection dialog.
function createCollectionDialog() {
    if (document.getElementById("collectionSaveDialog")) return;

    const dialog = document.createElement("div");
    dialog.id = "collectionSaveDialog";
    dialog.className = "collection-dialog hidden";

    dialog.innerHTML = `
        <div class="collection-dialog-backdrop" data-close-dialog></div>
        <div class="collection-dialog-panel" role="dialog" aria-modal="true">
            <button type="button" class="collection-dialog-close"
                    data-close-dialog aria-label="Close">×</button>
            <span class="eyebrow">SAVE YOUR INSPIRATION</span>
            <h3>Add to a collection</h3>
            <p class="collection-dialog-description">
                Choose an existing collection or create a new one.
            </p>
            <label for="collectionSelect">Your collections</label>
            <select id="collectionSelect"></select>
            <div class="collection-dialog-divider"><span>OR CREATE NEW</span></div>
            <input id="newCollectionName" type="text" maxlength="40"
                   placeholder="Enter a new collection name">
            <p class="collection-dialog-error" id="collectionDialogError"></p>
            <button type="button" class="primary-btn collection-dialog-save"
                    id="confirmCollectionSave">Save Photograph</button>
        </div>
    `;

    document.body.appendChild(dialog);

    dialog.querySelectorAll("[data-close-dialog]").forEach(button => {
        button.addEventListener("click", closeCollectionDialog);
    });

    document.getElementById("confirmCollectionSave")
        .addEventListener("click", confirmSaveToCollection);

    document.getElementById("newCollectionName")
        .addEventListener("keydown", event => {
            if (event.key === "Enter") confirmSaveToCollection();
        });
}

function openSaveToCollection(photoId) {
    photoToSaveId = photoId;
    createCollectionDialog();

    const dialog = document.getElementById("collectionSaveDialog");
    const select = document.getElementById("collectionSelect");
    const newName = document.getElementById("newCollectionName");
    const error = document.getElementById("collectionDialogError");

    select.innerHTML = "";

    collections.forEach(collection => {
        const option = document.createElement("option");
        option.value = collection.id;
        option.textContent = collection.name;
        select.appendChild(option);
    });

    if (collections.length === 0) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Create a collection below";
        select.appendChild(option);
        select.disabled = true;
    } else {
        select.disabled = false;
    }

    newName.value = "";
    error.textContent = "";
    dialog.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeCollectionDialog() {
    const dialog = document.getElementById("collectionSaveDialog");
    if (!dialog) return;

    dialog.classList.add("hidden");
    document.body.style.overflow = "";
    photoToSaveId = null;
}

function confirmSaveToCollection() {
    if (photoToSaveId === null) return;

    const select = document.getElementById("collectionSelect");
    const newName = document.getElementById("newCollectionName");
    const error = document.getElementById("collectionDialogError");

    let collection;

    if (newName.value.trim()) {
        collection = createCollection(newName.value);
        if (!collection) {
            error.textContent = "This name is already used or invalid.";
            return;
        }
    } else {
        collection = collections.find(item => item.id === select.value);
    }

    if (!collection) {
        error.textContent = "Choose a collection or enter a new name.";
        return;
    }

    if (collection.photoIds.includes(photoToSaveId)) {
        error.textContent = "This photograph is already saved here.";
        return;
    }

    collection.photoIds.push(photoToSaveId);
    saveCollections();
    renderCollections();
    closeCollectionDialog();
    showToast(`Saved to ${collection.name}.`);
}

function renderCollections() {
    collectionsGrid.innerHTML = "";

    collectionCount.textContent =
        `${collections.length} COLLECTION${collections.length === 1 ? "" : "S"}`;

    if (collections.length === 0) {
        const empty = document.createElement("p");
        empty.className = "collections-empty";
        empty.textContent = "No collections yet. Create your first collection above.";
        collectionsGrid.appendChild(empty);
        return;
    }

    collections.forEach(collection => {
        const savedPhotos = getCollectionPhotos(collection);
        const card = document.createElement("article");
        card.className = "collection-card";

        const preview = document.createElement("div");
        preview.className = "collection-preview";

        if (savedPhotos.length) {
            savedPhotos.slice(0, 3).forEach(photo => {
                const image = document.createElement("img");
                image.src = photo.image;
                image.alt = photo.title;
                image.loading = "lazy";
                preview.appendChild(image);
            });
        } else {
            const placeholder = document.createElement("span");
            placeholder.textContent = "✦";
            preview.appendChild(placeholder);
        }

        const details = document.createElement("div");
        details.className = "collection-details";

        const title = document.createElement("h3");
        title.textContent = collection.name;

        const count = document.createElement("p");
        count.textContent =
            `${savedPhotos.length} PHOTOGRAPH${savedPhotos.length === 1 ? "" : "S"}`;

        details.append(title, count);

        const actions = document.createElement("div");
        actions.className = "collection-actions";

        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.className = "collection-view-btn";
        viewButton.textContent = "View Collection";
        viewButton.addEventListener("click", () => openCollection(collection.id));

        const renameButton = document.createElement("button");
        renameButton.type = "button";
        renameButton.textContent = "Rename";
        renameButton.addEventListener("click", () => renameCollection(collection.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-collection";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteCollection(collection.id));

        actions.append(viewButton, renameButton, deleteButton);
        card.append(preview, details, actions);
        collectionsGrid.appendChild(card);
    });
}

function openCollection(collectionId) {
    const collection = collections.find(item => item.id === collectionId);
    if (!collection) return;

    activeCollectionId = collectionId;
    collectionViewTitle.textContent = collection.name;
    collectionPhotos.innerHTML = "";

    const savedPhotos = getCollectionPhotos(collection);

    if (savedPhotos.length === 0) {
        const empty = document.createElement("p");
        empty.className = "collections-empty";
        empty.textContent = "This collection is empty. Save photographs from the gallery.";
        collectionPhotos.appendChild(empty);
    }

    savedPhotos.forEach(photo => {
        const card = document.createElement("article");
        card.className = "saved-photo-card";

        const image = document.createElement("img");
        image.src = photo.image;
        image.alt = photo.title;
        image.loading = "lazy";

        const info = document.createElement("div");
        info.className = "saved-photo-info";

        const title = document.createElement("h4");
        title.textContent = photo.title;

        const description = document.createElement("p");
        description.textContent = `${photo.category} · ${photo.location}`;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () =>
            removePhotoFromCollection(collectionId, photo.id)
        );

        info.append(title, description, removeButton);
        card.append(image, info);
        collectionPhotos.appendChild(card);
    });

    collectionView.classList.remove("hidden");
    collectionView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function removePhotoFromCollection(collectionId, photoId) {
    const collection = collections.find(item => item.id === collectionId);
    if (!collection) return;

    collection.photoIds = collection.photoIds.filter(id => id !== photoId);
    saveCollections();
    renderCollections();
    openCollection(collectionId);
    showToast("Photograph removed from collection.");
}

function renameCollection(collectionId) {
    const collection = collections.find(item => item.id === collectionId);
    if (!collection) return;

    const name = prompt("Enter the new collection name:", collection.name);
    if (name === null) return;

    const cleanName = name.trim();

    if (!cleanName) {
        showToast("Collection name cannot be empty.");
        return;
    }

    if (collections.some(item =>
        item.id !== collectionId &&
        item.name.toLowerCase() === cleanName.toLowerCase()
    )) {
        showToast("A collection with this name already exists.");
        return;
    }

    collection.name = cleanName;
    saveCollections();
    renderCollections();

    if (activeCollectionId === collectionId) openCollection(collectionId);
    showToast("Collection renamed.");
}

function deleteCollection(collectionId) {
    const collection = collections.find(item => item.id === collectionId);
    if (!collection) return;

    if (!confirm(`Delete "${collection.name}"?`)) return;

    collections = collections.filter(item => item.id !== collectionId);
    saveCollections();
    renderCollections();

    if (activeCollectionId === collectionId) {
        activeCollectionId = null;
        collectionView.classList.add("hidden");
    }

    showToast("Collection deleted.");
}

closeCollectionView.addEventListener("click", () => {
    collectionView.classList.add("hidden");
    activeCollectionId = null;
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCollectionDialog();
});

renderCollections();
