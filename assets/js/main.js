/**
 * QA Portfolio - Global JavaScript (main.js)
 * Manages responsive sidebar toggle (desktop collapsed icon mode + mobile drawer),
 * perfectly sequenced cascading animations, live search & tag filtering, and modals.
 */

document.addEventListener('DOMContentLoaded', () => {
    // =============================================================
    // 1. SIDEBAR TOGGLE & STATE MANAGEMENT
    // =============================================================
    const container = document.querySelector('.portfolio-container');
    const sidebarToggles = document.querySelectorAll('.sidebar-toggle-btn, #sidebar-toggle');
    const sidebarCloseBtn = document.querySelector('.sidebar-close-btn');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    // Wrap bare text labels inside sidebar nav links and CV button so labels fade smoothly on collapse
    document.querySelectorAll('.sidebar .nav-links li a, .sidebar .btn-download').forEach(el => {
        if (el.querySelector('.sidebar-label')) return;
        Array.from(el.childNodes).forEach(node => {
            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '') {
                const span = document.createElement('span');
                span.className = 'sidebar-label';
                span.textContent = node.textContent.trim();
                el.replaceChild(span, node);
            }
        });
    });

    // Floating tooltip for collapsed desktop sidebar (avoids overflow-x clipping)
    let sidebarFloatingTooltip = null;
    function getSidebarTooltip() {
        if (!sidebarFloatingTooltip) {
            sidebarFloatingTooltip = document.createElement('div');
            sidebarFloatingTooltip.className = 'sidebar-floating-tooltip';
            sidebarFloatingTooltip.setAttribute('role', 'tooltip');
            document.body.appendChild(sidebarFloatingTooltip);
        }
        return sidebarFloatingTooltip;
    }

    function hideSidebarTooltip() {
        if (sidebarFloatingTooltip) {
            sidebarFloatingTooltip.classList.remove('visible');
        }
    }

    document.querySelectorAll('.sidebar .nav-links li a[data-tooltip], .sidebar .btn-download[data-tooltip]').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (!container || !container.classList.contains('collapsed') || window.innerWidth <= 992) return;
            const text = el.getAttribute('data-tooltip');
            if (!text) return;
            const tip = getSidebarTooltip();
            const rect = el.getBoundingClientRect();
            tip.textContent = text;
            tip.style.left = `${rect.right + 12}px`;
            tip.style.top = `${rect.top + rect.height / 2}px`;
            tip.classList.add('visible');
        });
        el.addEventListener('mouseleave', hideSidebarTooltip);
        el.addEventListener('click', hideSidebarTooltip);
    });

    // Load saved collapsed state from localStorage (Desktop)
    const isCollapsedSaved = localStorage.getItem('sidebar_collapsed') === 'true';
    if (container && window.innerWidth > 992) {
        if (isCollapsedSaved) {
            container.classList.add('collapsed');
        } else {
            container.classList.remove('collapsed');
        }
    } else if (container) {
        container.classList.remove('collapsed');
    }

    function toggleSidebar() {
        if (!container) return;
        
        if (window.innerWidth <= 992) {
            // Mobile / Tablet: ensure desktop collapsed state never hides drawer labels
            container.classList.remove('collapsed');
            hideSidebarTooltip();
            // Mobile / Tablet: toggle off-canvas drawer
            container.classList.toggle('mobile-open');
            if (container.classList.contains('mobile-open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        } else {
            // Desktop: toggle collapsed icon-only mode
            container.classList.toggle('collapsed');
            hideSidebarTooltip();
            const isNowCollapsed = container.classList.contains('collapsed');
            localStorage.setItem('sidebar_collapsed', isNowCollapsed);
        }
    }

    function closeMobileSidebar() {
        if (container && container.classList.contains('mobile-open')) {
            container.classList.remove('mobile-open');
            document.body.style.overflow = '';
        }
    }

    sidebarToggles.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSidebar();
        });
    });

    if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileSidebar();
        });
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => {
            closeMobileSidebar();
        });
    }

    window.addEventListener('resize', () => {
        hideSidebarTooltip();
        if (window.innerWidth > 992) {
            closeMobileSidebar();
            if (localStorage.getItem('sidebar_collapsed') === 'true') {
                container.classList.add('collapsed');
            } else {
                container.classList.remove('collapsed');
            }
        } else if (container) {
            // Ensure mobile drawer always displays full labels even if desktop was collapsed
            container.classList.remove('collapsed');
        }
    });

    // Deteksi apakah halaman saat ini berada di dalam subfolder (pages/)
    const isCurrentPageInsideSubfolder = /(?:^|[\\/])(pages|modul)[\\/]/i.test(window.location.pathname) || !!document.querySelector('link[href^="../assets/"]');

    // Helper untuk normalisasi path gambar & dokumen aset agar selalu valid baik di index.html maupun di pages/*.html
    function resolveAssetPath(path, isInsideSubpage = isCurrentPageInsideSubfolder) {
        if (!path || typeof path !== 'string' || path.trim() === '') return '';
        let p = path.trim();
        if (p.startsWith('http://') || p.startsWith('https://') || p.startsWith('//') || p.startsWith('data:')) {
            return p;
        }
        // Hapus semua awalan ../, ./, atau / agar path relatif dari root folder web
        p = p.replace(/^(\.\.\/|\.\/|\/)+/, '');

        // Normalisasi legacy folder names agar selalu mengarah ke struktur assets/ yang rapi
        const lower = p.toLowerCase();
        if (lower.startsWith('project/')) {
            p = 'assets/images/portfolio/' + p.slice(8);
        } else if (lower.startsWith('portofolio/')) {
            p = 'assets/images/portfolio/' + p.slice(11);
        } else if (lower.startsWith('medium/')) {
            p = 'assets/images/articles/' + p.slice(7);
        } else if (lower.startsWith('certification/')) {
            p = 'assets/images/certificates/' + p.slice(14);
        } else if (lower.startsWith('asset_img_thubnile/')) {
            p = 'assets/images/profile/' + p.slice(19);
        } else if (lower.startsWith('cv/')) {
            p = 'assets/cv/' + p.slice(3);
        }

        return isInsideSubpage ? `../${p}` : p;
    }

    // Helper pengurutan proyek/portofolio berdasarkan tanggal pembuatan (terbaru -> terlama)
    function getProjectSortScore(item) {
        if (!item) return 0;
        if (typeof item.createdDate === 'string' && item.createdDate.trim() !== '') {
            const m = item.createdDate.trim().match(/^(\d{4})(?:-(\d{1,2}))?/);
            if (m) {
                const year = parseInt(m[1], 10);
                const month = m[2] ? parseInt(m[2], 10) : 1;
                return year * 100 + month;
            }
        }
        const dur = String(item.duration || '');
        const years = dur.match(/\b(20\d{2})\b/g);
        if (years && years.length > 0) {
            return parseInt(years[years.length - 1], 10) * 100 + 1;
        }
        return 0;
    }

    function compareByCreatedDateDesc(a, b) {
        const diff = getProjectSortScore(b) - getProjectSortScore(a);
        if (diff !== 0) return diff;
        return (b.id || 0) - (a.id || 0);
    }

    function escapeHtmlAttr(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function buildProjectCardHtml(item, {
        sourceType = 'project',
        isInsideModul = false,
        revealClass = '',
        defaultBg = 'bg-a1',
        defaultTag = 'Proyek',
        showDate = false,
        group = ''
    } = {}) {
        const cleanPath = resolveAssetPath(item.imgUrl, isInsideModul);
        const imgStyle = cleanPath
            ? `style="background-image: url('${cleanPath}'); background-size: cover; background-position: top center;"`
            : '';
        const safeTitle = escapeHtmlAttr(item.title || 'Pratinjau');
        const viewBtnHtml = cleanPath
            ? `<button type="button" class="thumb-view-btn" data-thumb-src="${escapeHtmlAttr(cleanPath)}" data-thumb-title="${safeTitle}" onclick="return window.handleThumbViewBtnClick(event, this);" aria-label="Lihat thumbnail ${safeTitle}" title="Lihat Thumbnail Penuh"><i class="fa-solid fa-eye" aria-hidden="true"></i><span>View</span></button>`
            : '';
        const cardDesc = item.description || item.detailDesc || '';
        const ghBadge = item.githubUrl ? `<span class="card-gh-badge" title="Tersedia di GitHub"><i class="fa-brands fa-github"></i></span>` : '';
        const groupBadge = group === 'client'
            ? `<span class="card-gh-badge" title="Proyek Klien &amp; Instansi"><i class="fa-solid fa-building"></i></span>`
            : '';
        const dateLabel = showDate ? (item.displayDate || item.duration || '') : '';
        const groupAttr = group ? ` data-group="${group}"` : '';
        const rightBadges = groupBadge
            ? `<span style="display: inline-flex; align-items: center; gap: 6px;">${groupBadge}${ghBadge}</span>`
            : ghBadge;

        return `
            <div class="project-card glow-card${revealClass ? ' ' + revealClass : ''}" data-tag="${escapeHtmlAttr(item.tag || defaultTag)}"${groupAttr} onclick="if (event.target.closest('.thumb-view-btn')) return; openProjectDetailModal(${item.id}, '${sourceType}')" style="cursor: pointer;">
                <div class="project-img ${item.bgClass || defaultBg}" ${imgStyle}>${viewBtnHtml}</div>
                <div class="card-header-row">
                    <span class="tag">${item.tag || defaultTag}</span>
                    ${rightBadges}
                </div>
                <h3>${item.title || ''}</h3>
                <p>${cardDesc}</p>
                ${dateLabel ? `<div class="card-date-meta"><i class="fa-regular fa-calendar" aria-hidden="true"></i> <span>${dateLabel}</span></div>` : ''}
            </div>
        `;
    }

    // =============================================================
    // 1.4. DYNAMIC HANDLED PROJECTS RENDERING (From data/projects-data.js)
    // =============================================================
    function renderProjectsCards() {
        const projDataRaw = (typeof projectsData !== 'undefined' && Array.isArray(projectsData)) 
            ? projectsData 
            : ((typeof handledProjectsData !== 'undefined' && Array.isArray(handledProjectsData)) ? handledProjectsData : null);

        if (!projDataRaw) return;

        // Filter item kosong
        const validProjects = projDataRaw.filter(item => item && item.title && item.title.trim() !== '');

        // Urutkan dari proyek terbaru ke terlama berdasarkan tanggal pembuatan
        const projData = [...validProjects].sort(compareByCreatedDateDesc);

        const homeProjectsGrid = document.getElementById('homeProjectsGrid');
        if (homeProjectsGrid) {
            const homeItems = projData.slice(0, 4);
            homeProjectsGrid.innerHTML = homeItems.map(item => buildProjectCardHtml(item, {
                sourceType: 'project',
                isInsideModul: false,
                revealClass: 'reveal',
                defaultBg: 'bg-p1',
                defaultTag: 'Proyek'
            })).join('');
        }
    }

    renderProjectsCards();

    // =============================================================
    // 1.4.1. DYNAMIC PERSONAL PORTFOLIO RENDERING (From data/portfolio-data.js)
    // =============================================================
    function renderPortfolioCards() {
        const portDataRaw = (typeof portfolioData !== 'undefined' && Array.isArray(portfolioData)) 
            ? portfolioData 
            : ((typeof personalPortfolioData !== 'undefined' && Array.isArray(personalPortfolioData)) 
                ? personalPortfolioData 
                : ((typeof portofolioData !== 'undefined' && Array.isArray(portofolioData)) ? portofolioData : null));

        if (!portDataRaw) return;

        // Urutkan dari portofolio terbaru ke terlama berdasarkan tanggal pembuatan
        const portData = [...portDataRaw].sort(compareByCreatedDateDesc);

        const homePortfolioGrid = document.getElementById('homePortfolioGrid');
        const portfolioGrid = document.getElementById('portfolioGrid');

        if (homePortfolioGrid) {
            const homeItems = portData.slice(0, 4);
            homePortfolioGrid.innerHTML = homeItems.map(item => buildProjectCardHtml(item, {
                sourceType: 'portfolio',
                isInsideModul: false,
                revealClass: 'reveal',
                defaultBg: 'bg-p2',
                defaultTag: 'Portofolio',
                showDate: true
            })).join('');
        }

        if (portfolioGrid) {
            // Gabungkan Proyek Klien & Instansi (projectsData) + Portofolio Pribadi & Otomasi (portfolioData), urut tanggal pembuatan terbaru -> terlama
            const projDataRaw = (typeof projectsData !== 'undefined' && Array.isArray(projectsData))
                ? projectsData
                : ((typeof handledProjectsData !== 'undefined' && Array.isArray(handledProjectsData)) ? handledProjectsData : []);
            const clientProjects = [...projDataRaw]
                .filter(item => item && item.title && item.title.trim() !== '')
                .map(item => ({ item, sourceType: 'project', group: 'client' }));

            const personalItems = portData.map(item => ({ item, sourceType: 'portfolio', group: 'personal' }));
            const combinedItems = [...clientProjects, ...personalItems].sort((a, b) => compareByCreatedDateDesc(a.item, b.item));

            portfolioGrid.innerHTML = combinedItems.map(({ item, sourceType, group }) => buildProjectCardHtml(item, {
                sourceType,
                isInsideModul: true,
                defaultBg: 'bg-a2',
                defaultTag: 'Portofolio',
                showDate: true,
                group
            })).join('');
        }
    }

    renderPortfolioCards();

    // =============================================================
    // 1.4.2. SHARED ZOOM & PAN HELPER FOR LIGHTBOX VIEWERS
    // =============================================================
    function setLightboxZoomState(modalEl, zoomBtnEl, zoomed, stageEl = null) {
        if (!modalEl) return;
        modalEl.classList.toggle('is-zoomed', zoomed);
        if (zoomBtnEl) {
            zoomBtnEl.innerHTML = zoomed
                ? '<i class="fa-solid fa-magnifying-glass-minus"></i><span>Fit Layar</span>'
                : '<i class="fa-solid fa-magnifying-glass-plus"></i><span>Perbesar</span>';
        }
        if (stageEl) {
            if (zoomed) {
                requestAnimationFrame(() => {
                    stageEl.scrollLeft = Math.max(0, (stageEl.scrollWidth - stageEl.clientWidth) / 2);
                    stageEl.scrollTop = Math.max(0, (stageEl.scrollHeight - stageEl.clientHeight) / 2);
                });
            } else {
                stageEl.scrollTop = 0;
                stageEl.scrollLeft = 0;
            }
        }
    }

    function bindLightboxZoomAndPan(modalEl, stageEl, imgEl, zoomBtnEl, onClose) {
        if (!modalEl || !imgEl || modalEl.dataset.zoomBound === '1') return;
        modalEl.dataset.zoomBound = '1';

        let isDragging = false;
        let hasDragged = false;
        let startX = 0;
        let startY = 0;
        let scrollStartLeft = 0;
        let scrollStartTop = 0;

        const toggleZoom = () => {
            const zoomed = !modalEl.classList.contains('is-zoomed');
            setLightboxZoomState(modalEl, zoomBtnEl, zoomed, stageEl);
        };

        if (zoomBtnEl) {
            zoomBtnEl.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleZoom();
            });
        }

        if (stageEl) {
            imgEl.setAttribute('draggable', 'false');
            stageEl.addEventListener('mousedown', (e) => {
                if (!modalEl.classList.contains('is-zoomed') || e.button !== 0) return;
                isDragging = true;
                hasDragged = false;
                startX = e.clientX;
                startY = e.clientY;
                scrollStartLeft = stageEl.scrollLeft;
                scrollStartTop = stageEl.scrollTop;
                stageEl.classList.add('is-panning');
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
                    hasDragged = true;
                }
                stageEl.scrollLeft = scrollStartLeft - dx;
                stageEl.scrollTop = scrollStartTop - dy;
            });

            window.addEventListener('mouseup', () => {
                if (!isDragging) return;
                isDragging = false;
                stageEl.classList.remove('is-panning');
                if (hasDragged) {
                    setTimeout(() => { hasDragged = false; }, 50);
                }
            });
        }

        imgEl.addEventListener('click', (e) => {
            e.stopPropagation();
            if (hasDragged) return;
            toggleZoom();
        });

        modalEl.addEventListener('click', (e) => {
            if (hasDragged) return;
            if (e.target === modalEl || e.target === stageEl || e.target.classList.contains('cert-lightbox-footer')) {
                if (typeof onClose === 'function') onClose();
            }
        });
    }

    // =============================================================
    // 1.4.3. THUMBNAIL LIGHTBOX VIEWER (Untuk membaca detail thumbnail)
    // =============================================================
    function ensureThumbnailLightbox() {
        let modal = document.getElementById('thumbnailLightboxModal');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.id = 'thumbnailLightboxModal';
        modal.className = 'thumb-lightbox-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'thumbLightboxTitle');
        modal.innerHTML = `
            <div class="thumb-lightbox-toolbar">
                <h3 id="thumbLightboxTitle" class="thumb-lightbox-title">Pratinjau Thumbnail</h3>
                <div class="thumb-lightbox-actions">
                    <button type="button" id="thumbZoomToggleBtn" class="thumb-lightbox-btn" title="Perbesar / Fit Layar">
                        <i class="fa-solid fa-magnifying-glass-plus"></i>
                        <span>Perbesar</span>
                    </button>
                    <button type="button" id="thumbLightboxCloseBtn" class="thumb-lightbox-btn close-btn" aria-label="Tutup Pratinjau Thumbnail" title="Tutup">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
            <div class="thumb-lightbox-stage" id="thumbLightboxStage">
                <img id="thumbLightboxImg" class="thumb-lightbox-img" src="" alt="Pratinjau Thumbnail Resolusi Penuh">
            </div>
            <p class="thumb-lightbox-hint">Klik gambar untuk zoom 1:1 • Klik di luar gambar atau tekan ESC untuk menutup</p>
        `;
        document.body.appendChild(modal);

        const stageEl = modal.querySelector('#thumbLightboxStage');
        const imgEl = modal.querySelector('#thumbLightboxImg');
        const zoomBtn = modal.querySelector('#thumbZoomToggleBtn');
        const closeBtn = modal.querySelector('#thumbLightboxCloseBtn');

        bindLightboxZoomAndPan(modal, stageEl, imgEl, zoomBtn, () => window.closeThumbnailLightbox());
        if (closeBtn) closeBtn.addEventListener('click', () => window.closeThumbnailLightbox());

        return modal;
    }

    window.openThumbnailLightbox = function(imgSrc, titleText = 'Pratinjau Thumbnail') {
        if (!imgSrc) return;
        const modal = ensureThumbnailLightbox();
        const stageEl = modal.querySelector('#thumbLightboxStage');
        const imgEl = modal.querySelector('#thumbLightboxImg');
        const titleEl = modal.querySelector('#thumbLightboxTitle');
        const zoomBtn = modal.querySelector('#thumbZoomToggleBtn');

        setLightboxZoomState(modal, zoomBtn, false, stageEl);
        if (titleEl) titleEl.textContent = titleText || 'Pratinjau Thumbnail';
        if (imgEl) {
            imgEl.src = imgSrc;
            imgEl.alt = `Pratinjau ${titleText || 'Thumbnail'}`;
        }

        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    window.closeThumbnailLightbox = function() {
        const modal = document.getElementById('thumbnailLightboxModal');
        if (!modal) return;
        const stageEl = modal.querySelector('#thumbLightboxStage');
        const zoomBtn = modal.querySelector('#thumbZoomToggleBtn');
        setLightboxZoomState(modal, zoomBtn, false, stageEl);
        modal.classList.remove('active');
        modal.style.display = 'none';

        const detailModalOpen = document.querySelector('.modal-overlay.active, .cert-modal.active');
        document.body.style.overflow = detailModalOpen ? 'hidden' : 'auto';
    };

    window.handleThumbViewBtnClick = function(e, btn) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (!btn) return false;
        const src = btn.getAttribute('data-thumb-src') || '';
        const title = btn.getAttribute('data-thumb-title') || 'Pratinjau Thumbnail';
        if (src) {
            window.openThumbnailLightbox(src, title);
        }
        return false;
    };

    // =============================================================
    // 1.5. DYNAMIC ARTICLES RENDERING (From data/articles-data.js)
    // =============================================================
    function renderArticleCards() {
        if (typeof articlesData === 'undefined' || !Array.isArray(articlesData)) return;

        // Urutkan dari artikel terbaru ke terlama (ID terbesar / terakhir di atas)
        const sortedArticles = [...articlesData].sort((a, b) => (b.id || 0) - (a.id || 0));

        const homeArticlesGrid = document.getElementById('homeArticlesGrid');
        const articlesGrid = document.getElementById('articlesGrid');

        if (homeArticlesGrid) {
            // Render 4 artikel terbaru untuk Beranda (index.html)
            const homeItems = sortedArticles.slice(0, 4);
            homeArticlesGrid.innerHTML = homeItems.map(article => {
                const cleanPath = resolveAssetPath(article.imgUrl, false);
                const imgStyle = cleanPath ? `style="background-image: url('${cleanPath}');"` : '';
                return `
                    <a href="${article.url || 'pages/article.html'}" target="_blank" class="project-card glow-card reveal" data-tag="${article.tag || 'Pengujian'}">
                        <div class="project-img ${article.bgClass || 'bg-a1'}" ${imgStyle}></div>
                        <span class="tag">${article.tag || 'Artikel'}</span>
                        <h3>${article.title || ''}</h3>
                        <p>${article.description || ''}</p>
                    </a>
                `;
            }).join('');
        }

        if (articlesGrid) {
            // Render seluruh artikel dari terbaru ke terlama (pages/article.html)
            articlesGrid.innerHTML = sortedArticles.map(article => {
                const cleanPath = resolveAssetPath(article.imgUrl, true);
                const imgStyle = cleanPath ? `style="background-image: url('${cleanPath}');"` : '';
                return `
                    <a href="${article.url || '#'}" target="_blank" class="project-card glow-card" data-tag="${article.tag || 'Pengujian'}">
                        <div class="project-img ${article.bgClass || 'bg-a1'}" ${imgStyle}></div>
                        <span class="tag">${article.tag || 'Artikel'}</span>
                        <h3>${article.title || ''}</h3>
                        <p>${article.description || ''}</p>
                    </a>
                `;
            }).join('');
        }
    }

    renderArticleCards();

    // =============================================================
    // 1.6. DYNAMIC YOUTUBE VIDEOS RENDERING (From data/youtube-data.js)
    // =============================================================
    function getYouTubeThumbnail(url) {
        if (!url) return '';
        const regExp = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/|watch\?.+&v=))([\w-]{11})/;
        const match = url.match(regExp);
        return match && match[1] ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : '';
    }

    function renderVideoCards() {
        if (typeof videosData === 'undefined' || !Array.isArray(videosData)) return;

        // Urutkan dari video terbaru ke terlama (ID terbesar / terakhir di atas)
        const sortedVideos = [...videosData].sort((a, b) => (b.id || 0) - (a.id || 0));

        const homeVideosGrid = document.getElementById('homeVideosGrid');
        const videosGrid = document.getElementById('videosGrid');

        if (homeVideosGrid) {
            // Tampilkan 4 data video terbaru untuk Beranda (index.html)
            const homeItems = sortedVideos.slice(0, 4);
            homeVideosGrid.innerHTML = homeItems.map(video => {
                const autoThumb = getYouTubeThumbnail(video.url);
                const cleanPath = resolveAssetPath(video.imgUrl || autoThumb, false);
                const imgStyle = cleanPath ? `background-image: url('${cleanPath}'); background-size: cover; background-position: center;` : '';
                return `
                    <a href="${video.url || 'pages/youtube.html'}" target="_blank" class="project-card glow-card reveal" data-tag="${video.tag || 'Video'}">
                        <div class="project-img ${video.bgClass || 'bg-a1'}" style="display: flex; align-items: center; justify-content: center; position: relative; ${imgStyle}">
                            <div style="background: rgba(0, 0, 0, 0.35); position: absolute; inset: 0; border-radius: inherit; display: flex; align-items: center; justify-content: center;">
                                <i class="fa-brands fa-youtube" style="font-size: 42px; color: #FFFFFF; filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.75));"></i>
                            </div>
                        </div>
                        <span class="tag">${video.tag || 'Video'}</span>
                        <h3>${video.title || ''}</h3>
                        <p>${video.description || ''}</p>
                    </a>
                `;
            }).join('');
        }

        if (videosGrid) {
            // Render seluruh video dari terbaru ke terlama (pages/youtube.html)
            videosGrid.innerHTML = sortedVideos.map(video => {
                const autoThumb = getYouTubeThumbnail(video.url);
                const cleanPath = resolveAssetPath(video.imgUrl || autoThumb, true);
                const imgStyle = cleanPath ? `background-image: url('${cleanPath}'); background-size: cover; background-position: center;` : '';
                return `
                    <a href="${video.url || 'https://www.youtube.com/@nurauliakarismadewi'}" target="_blank" class="project-card glow-card" data-tag="${video.tag || 'Video'}">
                        <div class="project-img ${video.bgClass || 'bg-a1'}" style="display: flex; align-items: center; justify-content: center; position: relative; ${imgStyle}">
                            <div style="background: rgba(0, 0, 0, 0.35); position: absolute; inset: 0; border-radius: inherit; display: flex; align-items: center; justify-content: center;">
                                <i class="fa-brands fa-youtube" style="font-size: 42px; color: #FFFFFF; filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.75));"></i>
                            </div>
                        </div>
                        <span class="tag">${video.tag || 'Video'}</span>
                        <h3>${video.title || ''}</h3>
                        <p>${video.description || ''}</p>
                    </a>
                `;
            }).join('');
        }
    }

    renderVideoCards();

    // =============================================================
    // 1.7. DYNAMIC CERTIFICATES RENDERING (From data/certificates-data.js)
    // =============================================================
    function renderCertificateCards() {
        const certDataRaw = (typeof certificateData !== 'undefined' && Array.isArray(certificateData)) 
            ? certificateData 
            : ((typeof certificatesData !== 'undefined' && Array.isArray(certificatesData)) ? certificatesData : null);

        if (!certDataRaw) return;

        // Urutkan dari sertifikat terbaru ke terlama (ID terbesar / terakhir di atas)
        const certData = [...certDataRaw].sort((a, b) => (b.id || 0) - (a.id || 0));

        const homeCertGrid = document.getElementById('homeCertGrid');
        const certGrid = document.getElementById('certGrid');

        if (homeCertGrid) {
            // Render 4 sertifikat terbaru untuk Beranda (index.html)
            const homeItems = certData.slice(0, 4);
            homeCertGrid.innerHTML = homeItems.map(cert => {
                const cleanImg = resolveAssetPath(cert.imgUrl || '', false);
                const pagesList = Array.isArray(cert.pages) 
                    ? cert.pages.map(p => resolveAssetPath(p, false)).filter(Boolean).join(',') 
                    : cleanImg;

                let imgStyle = '';
                if (cleanImg && (cleanImg.startsWith('http') || cleanImg.includes('/'))) {
                    imgStyle = `style="background-image: url('${cleanImg}'); background-size: cover; background-position: center;"`;
                }

                return `
                    <div class="project-card glow-card cert-card reveal" 
                         data-source="${cert.tag || cert.source || 'Sertifikasi'}" 
                         data-tag="${cert.tag || 'Sertifikasi'}" 
                         data-category="${cert.category || cert.field || 'Sertifikasi'}"
                         data-field="${cert.field || ''}"
                         data-id="${cert.id}"
                         data-img="${cleanImg}" 
                         data-pages="${pagesList}" 
                         onclick="openCertDetailModal(${cert.id})"
                         style="cursor: pointer;">
                        <div class="project-img ${cert.bgClass || 'bg-c1'}" ${imgStyle}></div>
                        <span class="tag">${cert.category || cert.tag || 'Sertifikasi'}</span>
                        <h3>${cert.title || ''}</h3>
                        <p>${cert.description || ''}</p>
                    </div>
                `;
            }).join('');
        }

        if (certGrid) {
            // Render seluruh sertifikat dari terbaru ke terlama (pages/certificate.html)
            certGrid.innerHTML = certData.map(cert => {
                const cleanImg = resolveAssetPath(cert.imgUrl || '', true);
                const pagesList = Array.isArray(cert.pages) 
                    ? cert.pages.map(p => resolveAssetPath(p, true)).filter(Boolean).join(',') 
                    : cleanImg;

                let imgStyle = '';
                if (cleanImg && (cleanImg.startsWith('http') || cleanImg.includes('/'))) {
                    imgStyle = `style="background-image: url('${cleanImg}'); background-size: cover; background-position: center;"`;
                }

                return `
                    <div class="project-card glow-card cert-card" 
                         data-source="${cert.tag || cert.source || 'Sertifikasi'}" 
                         data-tag="${cert.tag || 'Sertifikasi'}" 
                         data-category="${cert.category || cert.field || 'Sertifikasi'}"
                         data-field="${cert.field || ''}"
                         data-id="${cert.id}"
                         data-img="${cleanImg}" 
                         data-pages="${pagesList}" 
                         onclick="openCertDetailModal(${cert.id})"
                         style="cursor: pointer;">
                        <div class="project-img ${cert.bgClass || 'bg-c1'}" ${imgStyle}></div>
                        <span class="tag">${cert.category || cert.tag || 'Sertifikasi'}</span>
                        <h3>${cert.title || ''}</h3>
                        <p>${cert.description || ''}</p>
                    </div>
                `;
            }).join('');
        }
    }

    renderCertificateCards();

    // =============================================================
    // 1.7B. DYNAMIC STATS BAR COUNTS (Sync with Data Arrays)
    // =============================================================
    function updateDynamicStats() {
        const videosStatEl = document.getElementById('statVideosCount');
        if (videosStatEl && typeof videosData !== 'undefined' && Array.isArray(videosData)) {
            videosStatEl.textContent = `${videosData.length}+`;
        }

        const certsStatEl = document.getElementById('statCertsCount');
        const certDataRaw = (typeof certificateData !== 'undefined' && Array.isArray(certificateData))
            ? certificateData
            : ((typeof certificatesData !== 'undefined' && Array.isArray(certificatesData)) ? certificatesData : null);
        if (certsStatEl && certDataRaw) {
            certsStatEl.textContent = `${certDataRaw.length}+`;
        }
    }

    updateDynamicStats();

    // =============================================================
    // 1.8. DYNAMIC TIMELINE RENDERING (From Data/timeline-data.js)
    // =============================================================
    function renderTimeline() {
        if (typeof timelineData === 'undefined' || !Array.isArray(timelineData)) return;

        const heroCardsGrid = document.getElementById('aboutHeroCardsGrid');
        const timelineContainer = document.getElementById('timelineContainer');
        const timelineModals = document.getElementById('timelineModalsContainer');

        if (heroCardsGrid) {
            heroCardsGrid.innerHTML = timelineData.map(item => {
                const imgPath = resolveAssetPath(item.miniCardImg, true);
                return `
                <div class="mini-card" onclick="handleHeroMiniCardClick('${item.modalId}', ${item.id})">
                    <img src="${imgPath}" alt="${item.miniCardLabel}">
                    <div class="mini-card-overlay">${item.miniCardLabel}</div>
                </div>
            `;
            }).join('');
        }

        if (timelineContainer) {
            const itemsHtml = timelineData.map((item, index) => {
                const isLast = index === timelineData.length - 1;
                const dotClass = item.isCurrent ? 'timeline-dot current' : 'timeline-dot';
                const badgeClass = item.isCurrent ? 'timeline-badge current' : 'timeline-badge';
                const subtitleClass = item.isCurrent ? 'timeline-card-subtitle current' : 'timeline-card-subtitle';
                const hasSub = item.subExperiences && Array.isArray(item.subExperiences) && item.subExperiences.length > 0;

                const subBranchHtml = hasSub ? `
                    <div class="timeline-sub-branch" id="subBranch-${item.id}">
                        <!-- Continuous main line pass through sub-branch -->
                        <div class="timeline-main-spine-pass"></div>
                        <!-- Branch connector curved into the dashed track -->
                        <div class="timeline-branch-connector"></div>

                        <div class="timeline-sub-branch-inner">
                            <div class="timeline-sub-branch-header">
                                <span class="sub-branch-badge">
                                    <i class="fa-solid fa-code-branch"></i> Sub-Pengalaman Terpilih di ${item.title}
                                </span>
                                <span class="sub-branch-count">${item.subExperiences.length} Pengalaman</span>
                            </div>
                            <div class="timeline-sub-track">
                                ${item.subExperiences.map(sub => `
                                    <div class="timeline-sub-row">
                                        <span class="sub-timeline-dot"></span>
                                        <div class="timeline-sub-card">
                                            <div class="timeline-sub-header">
                                                <div class="sub-icon-box">
                                                    <i class="${sub.icon || 'fa-solid fa-graduation-cap'}"></i>
                                                </div>
                                                <div class="sub-header-info">
                                                    <div class="sub-badge-row">
                                                        <span class="sub-category-tag">${sub.badge}</span>
                                                        <span class="sub-period-tag"><i class="fa-regular fa-clock"></i> ${sub.period}</span>
                                                    </div>
                                                    <h4 class="sub-card-title">${sub.title}</h4>
                                                    ${sub.highlight ? `<div class="sub-card-highlight"><i class="fa-solid fa-award"></i> ${sub.highlight}</div>` : ''}
                                                </div>
                                            </div>
                                            <div class="timeline-sub-body">
                                                <p class="sub-card-desc">${sub.description}</p>
                                                ${sub.skills && sub.skills.length ? `
                                                    <div class="sub-skills-list">
                                                        ${sub.skills.map(sk => `<span class="sub-skill-pill">${sk}</span>`).join('')}
                                                    </div>
                                                ` : ''}
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                ` : '';

                return `
                    <div class="timeline-item reveal ${isLast && !hasSub ? 'is-last' : ''}" id="timeline-item-${item.id}">
                        <div class="timeline-marker">
                            <span class="${dotClass}"></span>
                            ${!isLast ? '<div class="timeline-line"></div>' : ''}
                        </div>
                        <div class="timeline-card ${hasSub ? 'has-sub-card' : ''}" id="timeline-card-${item.id}" ${hasSub ? `onclick="handleTimelineCardClick(event, ${item.id})"` : ''}>
                            <div class="timeline-card-header">
                                <span class="${badgeClass}">
                                    ${item.category}
                                </span>
                                <span class="timeline-year">
                                    <i class="fa-regular fa-calendar-days"></i> ${item.year}
                                </span>
                            </div>
                            <h3 class="timeline-card-title">${item.title}</h3>
                            <p class="${subtitleClass}">${item.subtitle}</p>
                            <p class="timeline-card-desc">
                                ${item.description}
                            </p>
                            <div class="timeline-card-actions">
                                ${hasSub ? `
                                <button class="btn-sub-toggle" id="btnSubToggle-${item.id}" onclick="event.stopPropagation(); toggleSubBranch(${item.id})">
                                    <i class="fa-solid fa-layer-group"></i>
                                    <span class="btn-sub-text">Buka Sub-Pengalaman (${item.subExperiences.length})</span>
                                    <i class="fa-solid fa-chevron-down btn-sub-chevron"></i>
                                </button>
                                ` : ''}
                                <button class="btn-read-more" onclick="event.stopPropagation(); openModal('${item.modalId}')">
                                    Lihat Selengkapnya <i class="fa-solid fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    ${subBranchHtml}
                `;
            }).join('');

            timelineContainer.innerHTML = itemsHtml;
        }

        if (timelineModals) {
            timelineModals.innerHTML = timelineData.map(item => `
                <div id="${item.modalId}" class="modal-overlay" onclick="outsideClose(event, '${item.modalId}')">
                    <div class="modal-container">
                        <div class="modal-header">
                            <div>
                                <h3 style="margin: 0; font-size: 16px; font-weight: 700; color: var(--text-main);">${item.modalTitle}</h3>
                                <div style="display: flex; align-items: center; gap: 8px; margin-top: 6px;">
                                    <span style="font-size: 11px; font-weight: 700; color: var(--cyan-primary); background: #E0F2FE; padding: 2px 8px; border-radius: 6px;">${item.category}</span>
                                    <span style="font-size: 11.5px; color: var(--text-muted);"><i class="fa-regular fa-calendar-days"></i> ${item.year}</span>
                                </div>
                            </div>
                            <button class="modal-close" onclick="closeModal('${item.modalId}')" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="modal-body">
                            <ul>
                                ${item.details.map(d => `<li>${d}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    renderTimeline();

    // =============================================================
    // 2. PERFECTLY ORDERED CASCADING SCROLL & REVEAL ANIMATIONS
    // =============================================================

    // Select all reveal elements across the document
    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-up, .reveal-scale, ' +
        '.section-header, .stats-bar, .footer-card, .about-hero, .page-header-title, .article-controls, .qa-tools-section'
    );

    // Stagger all grid containers per-row in exact DOM order
    const gridContainers = document.querySelectorAll(
        '.projects-grid, .services-grid, .tools-grid, .hero-cards-grid'
    );

    const colsPerRow = window.innerWidth <= 992 ? 2 : 4;
    gridContainers.forEach(grid => {
        const cards = grid.children;
        Array.from(cards).forEach((card, i) => {
            card.classList.add('reveal');
            card.style.transitionDelay = `${((i % colsPerRow) * 0.08) + 0.05}s`;
        });
    });

    // Timeline items in about page
    const timelineItems = document.querySelectorAll('.timeline-card');
    timelineItems.forEach((item, i) => {
        item.classList.add('reveal');
        item.style.transitionDelay = `${((i % 2) * 0.08) + 0.05}s`;
    });

    const allRevealTargets = new Set();
    revealElements.forEach(el => {
        if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right') && !el.classList.contains('reveal-scale')) {
            el.classList.add('reveal');
        }
        allRevealTargets.add(el);
    });
    gridContainers.forEach(grid => {
        Array.from(grid.children).forEach(child => allRevealTargets.add(child));
    });
    timelineItems.forEach(item => allRevealTargets.add(item));

    function revealInViewportCheck() {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        allRevealTargets.forEach(el => {
            if (el.classList.contains('reveal-visible')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < vh - 12 && rect.bottom > 0) {
                el.classList.add('reveal-visible');
            }
        });
    }

    // Setup IntersectionObserver for smooth entrance
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.02,
            rootMargin: '0px 0px -10px 0px'
        });

        allRevealTargets.forEach(el => {
            revealObserver.observe(el);
        });

        // Initial check + lightweight scroll fallback for fast mobile scrolls
        requestAnimationFrame(revealInViewportCheck);
        let scrollRevealTicking = false;
        window.addEventListener('scroll', () => {
            if (!scrollRevealTicking) {
                scrollRevealTicking = true;
                requestAnimationFrame(() => {
                    revealInViewportCheck();
                    scrollRevealTicking = false;
                });
            }
        }, { passive: true });
    } else {
        // Fallback for older browsers
        allRevealTargets.forEach(el => {
            el.classList.add('reveal-visible');
        });
    }

    // =============================================================
    // 3. UNIFIED LIVE SEARCH & FILTERING WITH SEQUENTIAL RE-ANIMATION
    // =============================================================
    function initFilterSystem(searchId, containerId, attrName) {
        const searchInput = document.getElementById(searchId);
        const grid = document.getElementById(containerId);
        if (!grid) return;

        const tagBtns = grid.parentElement.querySelectorAll('.filter-tags .tag-btn');
        const cards = grid.querySelectorAll('.project-card, .article-card, .cert-card, .video-card');
        let currentFilter = 'all';

        let emptyStateEl = document.getElementById(`${containerId}-empty`);
        if (!emptyStateEl) {
            emptyStateEl = document.createElement('div');
            emptyStateEl.id = `${containerId}-empty`;
            emptyStateEl.className = 'filter-empty-state';
            emptyStateEl.setAttribute('role', 'status');
            emptyStateEl.setAttribute('aria-live', 'polite');
            emptyStateEl.hidden = true;
            emptyStateEl.innerHTML = `
                <div class="filter-empty-icon" aria-hidden="true">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>
                <h3>Tidak ada hasil yang cocok</h3>
                <p class="filter-empty-desc">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
                <button type="button" class="btn-reset-filter">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Reset Filter
                </button>
            `;
            grid.insertAdjacentElement('afterend', emptyStateEl);
        }

        const emptyDescEl = emptyStateEl.querySelector('.filter-empty-desc');
        const resetBtn = emptyStateEl.querySelector('.btn-reset-filter');

        function applyFilter() {
            const rawQuery = searchInput ? searchInput.value.trim() : '';
            const query = rawQuery.toLowerCase();
            let visibleCount = 0;

            cards.forEach(card => {
                const title = (card.querySelector('h3') ? card.querySelector('h3').textContent : '').toLowerCase();
                const desc = (card.querySelector('p') ? card.querySelector('p').textContent : '').toLowerCase();
                const tagAttr = (card.getAttribute(attrName) || '').toLowerCase();
                const cardTag = (card.getAttribute('data-tag') || '').toLowerCase();
                const cardSource = (card.getAttribute('data-source') || '').toLowerCase();
                const cardField = (card.getAttribute('data-field') || '').toLowerCase();
                const cardGroup = (card.getAttribute('data-group') || '').toLowerCase();
                const groupKeywords = cardGroup === 'client' ? 'proyek klien instansi enterprise' : (cardGroup === 'personal' ? 'karya mandiri portofolio pribadi' : '');
                const filterLower = currentFilter.toLowerCase();

                const matchesSearch = !query || title.includes(query) || desc.includes(query) || tagAttr.includes(query) || cardTag.includes(query) || cardSource.includes(query) || cardField.includes(query) || groupKeywords.includes(query);
                let matchesTag = (filterLower === 'all' || 
                                  tagAttr === filterLower || 
                                  cardTag === filterLower || 
                                  cardSource === filterLower || 
                                  tagAttr.includes(filterLower) || 
                                  cardSource.includes(filterLower));

                if (filterLower === 'proyek klien') {
                    matchesTag = cardGroup === 'client';
                } else if (!matchesTag && filterLower === 'qa engineering') {
                    matchesTag = tagAttr.includes('qa') || tagAttr.includes('pengujian') || tagAttr.includes('otomasi');
                } else if (!matchesTag && filterLower === 'mobile apps') {
                    matchesTag = tagAttr.includes('mobile') || tagAttr.includes('android');
                } else if (!matchesTag && filterLower === 'web apps') {
                    matchesTag = tagAttr.includes('web') && !tagAttr.includes('pengujian web');
                }

                if (matchesSearch && matchesTag) {
                    card.style.display = 'flex';
                    // Re-trigger clean cascading animation
                    card.classList.remove('filter-animate');
                    void card.offsetWidth; // Force reflow
                    card.style.animationDelay = `${visibleCount * 0.06}s`;
                    card.classList.add('filter-animate');
                    card.classList.add('reveal-visible');
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                    card.classList.remove('filter-animate');
                }
            });

            if (visibleCount === 0) {
                if (emptyDescEl) {
                    if (rawQuery && currentFilter !== 'all') {
                        emptyDescEl.textContent = `Tidak ditemukan data untuk "${rawQuery}" pada kategori "${currentFilter}".`;
                    } else if (rawQuery) {
                        emptyDescEl.textContent = `Tidak ditemukan data yang cocok dengan kata kunci "${rawQuery}".`;
                    } else if (currentFilter !== 'all') {
                        emptyDescEl.textContent = `Belum ada data pada kategori "${currentFilter}".`;
                    } else {
                        emptyDescEl.textContent = 'Belum ada data yang tersedia.';
                    }
                }
                grid.style.display = 'none';
                emptyStateEl.hidden = false;
            } else {
                grid.style.display = '';
                emptyStateEl.hidden = true;
            }
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                if (searchInput) searchInput.value = '';
                currentFilter = 'all';
                tagBtns.forEach(b => {
                    b.classList.toggle('active', (b.getAttribute('data-filter') || '') === 'all');
                });
                applyFilter();
                if (searchInput) searchInput.focus();
            });
        }

        if (searchInput) {
            searchInput.addEventListener('input', applyFilter);
        }

        tagBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tagBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.getAttribute('data-filter') || 'all';
                applyFilter();
            });
        });
    }

    // Initialize on relevant pages
    initFilterSystem('portfolioSearch', 'portfolioGrid', 'data-tag');
    initFilterSystem('articleSearch', 'articlesGrid', 'data-tag');
    initFilterSystem('certSearch', 'certGrid', 'data-category');
    initFilterSystem('videoSearch', 'videosGrid', 'data-tag');

    // =============================================================
    // 3B. MOBILE FILTER DRAWER TOGGLE
    // =============================================================
    document.querySelectorAll('.mobile-filter-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const controls = this.closest('.article-controls');
            if (controls) {
                const isOpen = controls.classList.toggle('filter-open');
                this.classList.toggle('active', isOpen);
            }
        });
    });

    // Close mobile filter dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.article-controls')) {
            document.querySelectorAll('.article-controls.filter-open').forEach(c => {
                c.classList.remove('filter-open');
            });
            document.querySelectorAll('.mobile-filter-btn.active').forEach(b => {
                b.classList.remove('active');
            });
        }
    });

    // =============================================================
    // 4. CERTIFICATE DETAIL MODAL & FULLSCREEN PREVIEW SLIDER
    // =============================================================
    const certModal = document.getElementById('certModal');
    const modalImg = document.getElementById('modalImg');
    const certCloseBtn = document.getElementById('certCloseBtn');
    const certPrevBtn = document.getElementById('certPrevBtn');
    const certNextBtn = document.getElementById('certNextBtn');
    const certCurrentPage = document.getElementById('certCurrentPage');
    const certTotalPages = document.getElementById('certTotalPages');
    const certPageIndicator = document.getElementById('certPageIndicator');

    const certDetailModal = document.getElementById('certDetailModal');
    const certDetailModalImg = document.getElementById('certDetailModalImg');
    const certDetailPrevBtn = document.getElementById('certDetailPrevBtn');
    const certDetailNextBtn = document.getElementById('certDetailNextBtn');

    let currentCertList = [];
    let currentCertIndex = 0;

    let currentCertDetailPages = [];
    let currentCertDetailIndex = 0;
    let currentActiveCert = null;

    // Menampilkan halaman sertifikat pada Modal Detail
    function showCertDetailSlide(index) {
        if (!currentCertDetailPages || currentCertDetailPages.length === 0) return;
        if (index < 0) index = 0;
        if (index >= currentCertDetailPages.length) index = currentCertDetailPages.length - 1;
        currentCertDetailIndex = index;

        const imgEl = document.getElementById('certDetailModalImg');
        const counterEl = document.getElementById('certDetailCurrentPage');
        const totalEl = document.getElementById('certDetailTotalPages');
        const toolbarEl = document.getElementById('certSliderToolbar');
        const pillsContainer = document.getElementById('certDetailPills');
        const prevBtn = document.getElementById('certDetailPrevBtn');
        const nextBtn = document.getElementById('certDetailNextBtn');

        if (imgEl) {
            imgEl.style.opacity = '0';
            imgEl.style.transform = 'scale(0.97)';
            setTimeout(() => {
                imgEl.onload = () => {
                    imgEl.style.opacity = '1';
                    imgEl.style.transform = 'scale(1)';
                };
                imgEl.src = currentCertDetailPages[currentCertDetailIndex];
                if (imgEl.complete) {
                    imgEl.style.opacity = '1';
                    imgEl.style.transform = 'scale(1)';
                }
            }, 40);
        }

        if (counterEl) counterEl.textContent = (currentCertDetailIndex + 1).toString();
        if (totalEl) totalEl.textContent = currentCertDetailPages.length.toString();

        if (toolbarEl) {
            toolbarEl.style.display = (currentCertDetailPages.length > 1) ? 'flex' : 'none';
        }

        if (prevBtn) prevBtn.disabled = (currentCertDetailIndex === 0);
        if (nextBtn) nextBtn.disabled = (currentCertDetailIndex === currentCertDetailPages.length - 1);

        if (pillsContainer) {
            if (currentCertDetailPages.length > 1) {
                pillsContainer.style.display = 'flex';
                pillsContainer.innerHTML = currentCertDetailPages.map((_, idx) => `
                    <button type="button" class="cert-page-pill ${idx === currentCertDetailIndex ? 'active' : ''}" 
                            onclick="showCertDetailSlide(${idx})">
                        <i class="fa-solid fa-file-image"></i> Lembar ${idx + 1}
                    </button>
                `).join('');
            } else {
                pillsContainer.style.display = 'none';
                pillsContainer.innerHTML = '';
            }
        }
    }
    window.showCertDetailSlide = showCertDetailSlide;

    // Membuka Modal Detail Sertifikat Lengkap
    window.openCertDetailModal = function(id) {
        const certDataRaw = (typeof certificateData !== 'undefined' && Array.isArray(certificateData)) 
            ? certificateData 
            : ((typeof certificatesData !== 'undefined' && Array.isArray(certificatesData)) ? certificatesData : null);

        if (!certDataRaw || certDataRaw.length === 0) return;

        const cert = certDataRaw.find(c => c.id === id) || certDataRaw[0];
        if (!cert) return;
        currentActiveCert = cert;

        const modal = document.getElementById('certDetailModal');
        if (!modal) return;

        // Normalisasi daftar lembar/halaman gambar sertifikat
        let rawPages = [];
        if (Array.isArray(cert.pages) && cert.pages.length > 0) {
            rawPages = cert.pages;
        } else if (cert.imgUrl) {
            rawPages = [cert.imgUrl];
        }

        currentCertDetailPages = rawPages.map(p => resolveAssetPath(p)).filter(Boolean);
        currentCertDetailIndex = 0;

        // Mengisi elemen teks informasi detail sertifikat
        const tagEl = document.getElementById('modalCertTag');
        const titleEl = document.getElementById('certDetailTitle');
        const issuerEl = document.getElementById('certDetailIssuer');
        const descEl = document.getElementById('certDetailDesc');
        const specIssuerEl = document.getElementById('certSpecIssuer');
        const specFieldEl = document.getElementById('certSpecField');
        const specPagesEl = document.getElementById('certSpecPages');

        if (tagEl) tagEl.textContent = cert.tag || 'Sertifikasi';
        if (titleEl) titleEl.textContent = cert.title || '';
        if (issuerEl) issuerEl.textContent = cert.source || cert.tag || 'Lembaga Pelatihan Terakreditasi';
        if (descEl) descEl.textContent = cert.description || 'Sertifikasi kompetensi Quality Assurance Engineer dan keahlian rekayasa sistem.';
        if (specIssuerEl) specIssuerEl.textContent = cert.source || '-';
        if (specFieldEl) specFieldEl.textContent = cert.field || (cert.tag === 'SanberCode' ? 'QA Engineer / Automation Testing' : (cert.tag === 'Dicoding' ? 'Mobile Developer / Software Engineer' : cert.tag));
        if (specPagesEl) specPagesEl.textContent = `${currentCertDetailPages.length} Lembar Dokumen Resmi`;

        // Render slide awal
        showCertDetailSlide(0);

        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    // Navigasi prev/next pada Modal Detail
    if (certDetailPrevBtn) {
        certDetailPrevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentCertDetailIndex > 0) {
                showCertDetailSlide(currentCertDetailIndex - 1);
            }
        });
    }

    if (certDetailNextBtn) {
        certDetailNextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentCertDetailIndex < currentCertDetailPages.length - 1) {
                showCertDetailSlide(currentCertDetailIndex + 1);
            }
        });
    }

    // Membuka Gambar Resolusi Penuh (Fullscreen Lightbox)
    window.openCertZoom = function() {
        if (!currentCertDetailPages || currentCertDetailPages.length === 0) {
            const detailImg = document.getElementById('certDetailModalImg');
            if (detailImg && detailImg.src) {
                currentCertDetailPages = [detailImg.src];
                currentCertDetailIndex = 0;
            } else {
                return;
            }
        }
        currentCertList = currentCertDetailPages;
        currentCertIndex = currentCertDetailIndex;

        const targetModal = document.getElementById('certModal') || certModal;
        const certTitleEl = document.getElementById('certLightboxTitle');
        const detailTitleEl = document.getElementById('certDetailTitle');
        if (certTitleEl) {
            certTitleEl.textContent = (currentActiveCert && currentActiveCert.title)
                || (detailTitleEl && detailTitleEl.textContent)
                || 'Pratinjau Sertifikat';
        }

        if (targetModal) {
            const certStageEl = document.getElementById('certImgStage') || targetModal.querySelector('.cert-img-wrapper');
            const certImgEl = document.getElementById('modalImg') || modalImg;
            const certZoomBtn = document.getElementById('certZoomToggleBtn');
            bindLightboxZoomAndPan(targetModal, certStageEl, certImgEl, certZoomBtn, closeCertLightbox);
            setLightboxZoomState(targetModal, certZoomBtn, false, certStageEl);
        }

        showCertSlide(currentCertIndex);

        if (targetModal) {
            targetModal.classList.add('active');
            targetModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    // Slider untuk Lightbox Resolusi Penuh
    function showCertSlide(index) {
        if (!currentCertList || currentCertList.length === 0) return;
        if (index < 0) index = 0;
        if (index >= currentCertList.length) index = currentCertList.length - 1;
        currentCertIndex = index;

        const targetModal = document.getElementById('certModal') || certModal;
        const certStageEl = document.getElementById('certImgStage') || (targetModal && targetModal.querySelector('.cert-img-wrapper'));
        const certZoomBtn = document.getElementById('certZoomToggleBtn');
        setLightboxZoomState(targetModal, certZoomBtn, false, certStageEl);

        const currentModalImg = document.getElementById('modalImg') || modalImg;
        const currPage = document.getElementById('certCurrentPage') || certCurrentPage;
        const totPages = document.getElementById('certTotalPages') || certTotalPages;
        const pageInd = document.getElementById('certPageIndicator') || certPageIndicator;
        const prevB = document.getElementById('certPrevBtn') || certPrevBtn;
        const nextB = document.getElementById('certNextBtn') || certNextBtn;

        if (currentModalImg) {
            currentModalImg.style.opacity = '0';
            currentModalImg.style.transform = 'scale(0.96)';
            setTimeout(() => {
                currentModalImg.onload = () => {
                    currentModalImg.style.opacity = '1';
                    currentModalImg.style.transform = 'scale(1)';
                };
                currentModalImg.src = currentCertList[currentCertIndex];
                if (currentModalImg.complete) {
                    currentModalImg.style.opacity = '1';
                    currentModalImg.style.transform = 'scale(1)';
                }
            }, 40);
        }

        if (currPage) currPage.textContent = (currentCertIndex + 1).toString();
        if (totPages) totPages.textContent = currentCertList.length.toString();

        if (pageInd) {
            pageInd.style.display = (currentCertList.length > 1) ? 'inline-flex' : 'none';
        }

        if (prevB && nextB) {
            if (currentCertList.length <= 1) {
                prevB.style.display = 'none';
                nextB.style.display = 'none';
            } else {
                prevB.style.display = 'flex';
                nextB.style.display = 'flex';
                prevB.disabled = (currentCertIndex === 0);
                nextB.disabled = (currentCertIndex === currentCertList.length - 1);
            }
        }
    }
    window.showCertSlide = showCertSlide;

    function closeCertLightbox() {
        const targetModal = document.getElementById('certModal') || certModal;
        if (targetModal) {
            const certStageEl = document.getElementById('certImgStage') || targetModal.querySelector('.cert-img-wrapper');
            const certZoomBtn = document.getElementById('certZoomToggleBtn');
            setLightboxZoomState(targetModal, certZoomBtn, false, certStageEl);
            targetModal.classList.remove('active');
            targetModal.style.display = 'none';
            const detailModal = document.getElementById('certDetailModal');
            if (!detailModal || !detailModal.classList.contains('active')) {
                document.body.style.overflow = 'auto';
            }
        }
    }
    window.closeCertLightbox = closeCertLightbox;

    // Delegasi klik kartu sertifikat bila belum terpicu
    document.addEventListener('click', (e) => {
        const card = e.target.closest('.cert-card');
        if (card && !e.target.closest('.modal-container')) {
            const certId = card.getAttribute('data-id');
            if (certId) {
                openCertDetailModal(parseInt(certId, 10));
            }
        }
    });

    if (certPrevBtn) {
        certPrevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentCertIndex > 0) {
                showCertSlide(currentCertIndex - 1);
            }
        });
    }

    if (certNextBtn) {
        certNextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentCertIndex < currentCertList.length - 1) {
                showCertSlide(currentCertIndex + 1);
            }
        });
    }

    if (certCloseBtn) {
        certCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeCertLightbox();
        });
    }

    // =============================================================
    // 5. MODAL CONTROLS (About Timeline & Project Modals)
    // =============================================================
    window.openProjectDetailModal = function(id, type = 'project') {
        let targetDataset = null;
        if (type === 'portfolio') {
            targetDataset = (typeof portfolioData !== 'undefined' && Array.isArray(portfolioData))
                ? portfolioData
                : ((typeof personalPortfolioData !== 'undefined' && Array.isArray(personalPortfolioData)) ? personalPortfolioData : null);
        } else {
            targetDataset = (typeof projectsData !== 'undefined' && Array.isArray(projectsData))
                ? projectsData
                : ((typeof handledProjectsData !== 'undefined' && Array.isArray(handledProjectsData)) ? handledProjectsData : null);
        }

        // Fallbacks if one is not defined
        if (!targetDataset || targetDataset.length === 0) {
            targetDataset = (typeof projectsData !== 'undefined' && Array.isArray(projectsData)) 
                ? projectsData 
                : ((typeof portfolioData !== 'undefined' && Array.isArray(portfolioData)) ? portfolioData : null);
        }
        if (!targetDataset) return;

        const project = targetDataset.find(p => p.id === id) || targetDataset[0];
        if (!project) return;

        const modal = document.getElementById('projectDetailModal');
        if (!modal) return;

        const titleEl = document.getElementById('modalProjectTitle');
        const tagEl = document.getElementById('modalProjectTag');
        const nameEl = document.getElementById('modalProjectName');
        const descEl = document.getElementById('modalProjectDesc');
        const techEl = document.getElementById('modalProjectTech');
        const roleEl = document.getElementById('modalProjectRole');
        const durationEl = document.getElementById('modalProjectDuration');
        const categoryEl = document.getElementById('modalProjectCategory');
        const bannerEl = document.getElementById('modalProjectBanner');

        if (titleEl) titleEl.textContent = `Detail ${type === 'portfolio' ? 'Portofolio' : 'Proyek'} – ${project.tag || 'Ikhtisar'}`;
        if (tagEl) tagEl.textContent = project.tag || (type === 'portfolio' ? 'Portofolio' : 'Proyek');
        if (nameEl) nameEl.textContent = project.detailName || project.title;
        if (descEl) descEl.textContent = project.detailDesc || project.description;
        if (roleEl) roleEl.textContent = project.role || 'Quality Assurance Engineer';
        if (durationEl) durationEl.textContent = project.duration || '-';
        if (categoryEl) categoryEl.textContent = project.tag || 'Quality Assurance';

        if (bannerEl) {
            const bgClass = project.bannerBg || project.bgClass || 'bg-a1';
            bannerEl.className = `project-banner-preview ${bgClass}`;

            const rawImg = project.bannerImg || project.imgUrl || '';
            const cleanImg = resolveAssetPath(rawImg);
            if (cleanImg) {
                bannerEl.style.backgroundImage = `url('${cleanImg}')`;
                bannerEl.style.backgroundPosition = 'top center';
                bannerEl.classList.add('has-thumb');
                bannerEl.onclick = () => window.openThumbnailLightbox(cleanImg, project.detailName || project.title || 'Pratinjau Thumbnail');
            } else {
                bannerEl.style.backgroundImage = '';
                bannerEl.style.backgroundPosition = '';
                bannerEl.classList.remove('has-thumb');
                bannerEl.onclick = null;
            }

            // Banner Badge & Overlay handling (bisa diatur langsung di projects-data.js)
            const bannerBadgeEl = document.getElementById('modalProjectBannerBadge') || bannerEl.querySelector('.banner-badge');
            let bannerOverlayEl = bannerEl.querySelector('.banner-overlay');

            let badgeText = '';
            let badgeIcon = (project.bannerIcon !== undefined) ? project.bannerIcon : 'fa-solid fa-shield-check';

            if (project.bannerBadge !== undefined && project.bannerBadge !== null) {
                if (typeof project.bannerBadge === 'object') {
                    badgeText = project.bannerBadge.text || '';
                    if (project.bannerBadge.icon !== undefined) badgeIcon = project.bannerBadge.icon;
                } else {
                    badgeText = String(project.bannerBadge);
                }
            } else if (project.banner && (project.banner.badge || project.banner.text)) {
                badgeText = project.banner.badge || project.banner.text || '';
                if (project.banner.icon !== undefined) badgeIcon = project.banner.icon;
            } else {
                badgeText = type === 'portfolio' ? 'Portofolio Terverifikasi' : 'Pengujian Web & Aplikasi Mobile';
            }

            const showBadge = !(project.bannerBadge === false || badgeText === 'false' || badgeText === '');

            if (bannerOverlayEl) {
                bannerOverlayEl.style.display = (showBadge || cleanImg) ? 'flex' : 'none';
            }

            if (bannerBadgeEl) {
                bannerBadgeEl.style.display = showBadge ? 'inline-flex' : 'none';
            }

            if (showBadge) {
                const iconHtml = (badgeIcon && badgeIcon !== 'none') ? `<i class="${badgeIcon}"></i> ` : '';
                const badgeHtml = (badgeText.includes('<i') || badgeText.includes('<svg') || badgeText.includes('<span'))
                    ? badgeText
                    : `${iconHtml}${badgeText}`;

                if (bannerBadgeEl) {
                    bannerBadgeEl.innerHTML = badgeHtml;
                } else if (bannerOverlayEl) {
                    const newBadge = document.createElement('div');
                    newBadge.className = 'banner-badge';
                    newBadge.id = 'modalProjectBannerBadge';
                    newBadge.innerHTML = badgeHtml;
                    bannerOverlayEl.appendChild(newBadge);
                }
            }

            if (bannerOverlayEl) {
                let bannerViewBtn = bannerOverlayEl.querySelector('.banner-view-btn');
                if (cleanImg) {
                    if (!bannerViewBtn) {
                        bannerViewBtn = document.createElement('button');
                        bannerViewBtn.type = 'button';
                        bannerViewBtn.className = 'banner-view-btn';
                        bannerViewBtn.innerHTML = '<i class="fa-solid fa-expand" aria-hidden="true"></i> <span>View Gambar</span>';
                        bannerOverlayEl.appendChild(bannerViewBtn);
                    }
                    bannerViewBtn.style.display = 'inline-flex';
                    bannerViewBtn.onclick = (ev) => {
                        ev.stopPropagation();
                        window.openThumbnailLightbox(cleanImg, project.detailName || project.title || 'Pratinjau Thumbnail');
                    };
                } else if (bannerViewBtn) {
                    bannerViewBtn.style.display = 'none';
                }
            }
        }

        if (techEl) {
            const badges = Array.isArray(project.tech) 
                ? project.tech.map(t => `<span class="modal-tech-badge">${t}</span>`).join('') 
                : `<span class="modal-tech-badge">${project.tag}</span>`;
            techEl.innerHTML = badges;
        }

        const githubRow = document.getElementById('modalProjectGithubRow');
        const githubSpecLink = document.getElementById('modalProjectGithubSpecLink');

        if (project.githubUrl) {
            if (githubRow) githubRow.style.display = 'flex';
            if (githubSpecLink) githubSpecLink.href = project.githubUrl;
        } else {
            if (githubRow) githubRow.style.display = 'none';
        }

        modal.classList.add('active');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    window.openModal = function(modalId) {
        if (typeof modalId === 'string' && modalId.startsWith('modal-p')) {
            const num = parseInt(modalId.replace('modal-p', ''));
            if (!isNaN(num)) {
                window.openProjectDetailModal(num);
                return;
            }
        }
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    window.outsideClose = function(event, modalId) {
        if (event.target.id === modalId) {
            window.closeModal(modalId);
        }
    };

    window.toggleSubBranch = function(itemId) {
        const branch = document.getElementById(`subBranch-${itemId}`);
        const btn = document.getElementById(`btnSubToggle-${itemId}`);
        const card = document.getElementById(`timeline-card-${itemId}`);
        if (!branch) return;

        const isOpen = branch.classList.contains('is-open');
        if (isOpen) {
            branch.classList.remove('is-open');
            if (btn) {
                const textSpan = btn.querySelector('.btn-sub-text');
                const subCount = (typeof timelineData !== 'undefined' && Array.isArray(timelineData))
                    ? (timelineData.find(d => d.id === itemId)?.subExperiences?.length || 5)
                    : 5;
                if (textSpan) textSpan.textContent = `Buka Sub-Pengalaman (${subCount})`;
                btn.classList.remove('active');
            }
            if (card) card.classList.remove('sub-expanded');
        } else {
            branch.classList.add('is-open');
            if (btn) {
                const textSpan = btn.querySelector('.btn-sub-text');
                if (textSpan) textSpan.textContent = 'Tutup Sub-Pengalaman';
                btn.classList.add('active');
            }
            if (card) card.classList.add('sub-expanded');

            // Ensure card and top of branch are cleanly visible without clipping
            if (card) {
                setTimeout(() => {
                    const rect = card.getBoundingClientRect();
                    if (rect.top < 85) {
                        const targetTop = rect.top + window.pageYOffset - 90;
                        window.scrollTo({
                            top: Math.max(0, targetTop),
                            behavior: 'smooth'
                        });
                    }
                }, 100);
            }
        }
    };

    window.handleTimelineCardClick = function(event, itemId) {
        if (event.target.closest('button') || event.target.closest('a') || event.target.closest('.timeline-sub-card')) {
            return;
        }
        window.toggleSubBranch(itemId);
    };

    window.handleHeroMiniCardClick = function(modalId, itemId) {
        if (typeof timelineData !== 'undefined') {
            const item = timelineData.find(d => d.id === itemId);
            if (item && item.subExperiences && item.subExperiences.length > 0) {
                const targetCard = document.getElementById(`timeline-card-${itemId}`) || document.getElementById(`timeline-item-${itemId}`);
                const branch = document.getElementById(`subBranch-${itemId}`);

                if (targetCard) {
                    if (branch && !branch.classList.contains('is-open')) {
                        window.toggleSubBranch(itemId);
                    }

                    // Smooth scroll with proper top offset so the card AND sub-branch are 100% visible
                    const navOffset = 85;
                    const cardTop = targetCard.getBoundingClientRect().top + window.pageYOffset;
                    window.scrollTo({
                        top: Math.max(0, cardTop - navOffset),
                        behavior: 'smooth'
                    });

                    targetCard.classList.add('highlight-pulse');
                    setTimeout(() => targetCard.classList.remove('highlight-pulse'), 1800);
                    return;
                }
            }
        }
        window.openModal(modalId);
    };

    const closeModalButtons = document.querySelectorAll('.close-modal, .modal-close');
    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = btn.closest('.modal-overlay') || btn.closest('.cert-modal');
            if (modal) {
                modal.classList.remove('active');
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });

    // Kontrol Keyboard Global (Lightbox Thumbnail, Sertifikat Slider, Modal ESC)
    document.addEventListener('keydown', (e) => {
        const thumbModal = document.getElementById('thumbnailLightboxModal');
        if (thumbModal && thumbModal.classList.contains('active')) {
            if (e.key === 'Escape') {
                window.closeThumbnailLightbox();
            }
            return;
        }

        if (certModal && certModal.classList.contains('active')) {
            if (e.key === 'ArrowLeft' && certPrevBtn && !certPrevBtn.disabled) {
                certPrevBtn.click();
            } else if (e.key === 'ArrowRight' && certNextBtn && !certNextBtn.disabled) {
                certNextBtn.click();
            } else if (e.key === 'Escape') {
                closeCertLightbox();
            }
            return;
        }

        const detailModal = document.getElementById('certDetailModal');
        if (detailModal && detailModal.classList.contains('active')) {
            if (e.key === 'ArrowLeft' && currentCertDetailIndex > 0) {
                showCertDetailSlide(currentCertDetailIndex - 1);
            } else if (e.key === 'ArrowRight' && currentCertDetailIndex < currentCertDetailPages.length - 1) {
                showCertDetailSlide(currentCertDetailIndex + 1);
            } else if (e.key === 'Escape') {
                window.closeModal('certDetailModal');
            }
            return;
        }

        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active, .cert-modal[style*="display: flex"], .cert-modal.active').forEach(modal => {
                modal.classList.remove('active');
                modal.style.display = 'none';
            });
            document.body.style.overflow = 'auto';
            closeMobileSidebar();
        }
    });

    // =============================================================
    // 6. CONTACT FORM AUTO RESET
    // =============================================================
    const contactForm = document.querySelector('.footer-middle form');
    if (contactForm) {
        contactForm.addEventListener('submit', function() {
            setTimeout(() => {
                this.reset();
            }, 500);
        });
    }

    // =============================================================
    // 7. REALISTIC INTERACTIVE 3D LANYARD WITH CURSOR PHYSICS
    // =============================================================
    // REALISTIC PENDULUM SWAY LANYARD (SWAY KANAN-KIRI MULUS & MENYATU)
    // =============================================================
    const lanyardContainer = document.getElementById('lanyardContainer');
    const heroLanyardScene = document.getElementById('heroLanyardScene');
    const lanyardDropWrapper = document.getElementById('lanyardDropWrapper');
    const idCardBack = document.getElementById('idCardBack');
    const idCardFront = document.getElementById('idCardFront');

    if (lanyardContainer && heroLanyardScene) {
        // Reset inline transforms so both cards remain unified as a single badge stack
        if (idCardBack) idCardBack.style.transform = '';
        if (idCardFront) idCardFront.style.transform = '';

        // Clear CSS drop-in animation lock once entrance completes
        if (lanyardDropWrapper) {
            lanyardDropWrapper.addEventListener('animationend', () => {
                lanyardDropWrapper.style.animation = 'none';
            });
            setTimeout(() => {
                lanyardDropWrapper.style.animation = 'none';
            }, 1600);
        }

        let currentRotZ = 0;
        let currentTransX = 0;
        let currentRotY = 0;

        let targetRotZ = 0;
        let targetTransX = 0;
        let targetRotY = 0;

        let isHovered = false;
        let animationFrameId = null;
        const isTouchLike = () => window.matchMedia('(hover: none)').matches || window.innerWidth <= 992;

        function updateLanyardPhysics(timestamp) {
            // Pada mobile/layar sentuh tanpa mouse, berikan ayunan pendulum lembut otomatis saat tidak disentuh
            if (!isHovered && isTouchLike()) {
                const t = (timestamp || performance.now()) * 0.0016;
                targetRotZ = Math.sin(t) * 2.4;
                targetTransX = Math.sin(t) * 3.8;
                targetRotY = Math.cos(t * 0.85) * 3.0;
            }

            // Silky smooth spring damping (lerp)
            const lerp = 0.065;
            currentRotZ += (targetRotZ - currentRotZ) * lerp;
            currentTransX += (targetTransX - currentTransX) * lerp;
            currentRotY += (targetRotY - currentRotY) * lerp;

            // Seluruh kartu & tali berayun bersamaan ke kanan-kiri dari poros atas
            lanyardContainer.style.transform = `translateX(${currentTransX}px) rotateZ(${currentRotZ}deg) rotateY(${currentRotY}deg)`;

            // Bayangan halus di bawah kartu bergeser natural mengikuti sudut ayunan
            if (idCardFront) {
                const shadowX = -currentRotZ * 1.6;
                idCardFront.style.boxShadow = `${shadowX}px 18px 38px -6px rgba(15, 23, 42, 0.16), 0 4px 12px rgba(15, 23, 42, 0.06)`;
            }

            const diff = Math.abs(targetRotZ - currentRotZ) + Math.abs(targetTransX - currentTransX);
            if (isHovered || isTouchLike() || diff > 0.01) {
                animationFrameId = requestAnimationFrame(updateLanyardPhysics);
            } else {
                animationFrameId = null;
            }
        }

        function startPhysicsLoop() {
            if (!animationFrameId) {
                animationFrameId = requestAnimationFrame(updateLanyardPhysics);
            }
        }

        // Mulai ayunan lembut otomatis di mobile setelah animasi drop-in selesai
        if (isTouchLike()) {
            setTimeout(() => {
                startPhysicsLoop();
            }, 1450);
        }

        function handleCursorMove(clientX, clientY) {
            const rect = heroLanyardScene.getBoundingClientRect();
            
            // Active zone di sekitar kartu
            const margin = 160;
            const isNear = (
                clientX >= rect.left - margin &&
                clientX <= rect.right + margin &&
                clientY >= rect.top - margin &&
                clientY <= rect.bottom + margin
            );

            if (!isNear) {
                if (isHovered) {
                    isHovered = false;
                    targetRotZ = 0;
                    targetTransX = 0;
                    targetRotY = 0;
                    startPhysicsLoop();
                }
                return;
            }

            isHovered = true;
            const centerX = rect.left + rect.width / 2;

            // Posisi horizontal ternormalisasi (-1.2 s/d 1.2)
            const normX = Math.max(-1.2, Math.min(1.2, (clientX - centerX) / (rect.width * 0.65)));

            // Gerakan ayunan kanan-kiri (pendulum sway)
            targetRotZ = normX * 8.5;       // Ayunan derajat rotasi kanan-kiri
            targetTransX = normX * 14;      // Pergeseran posisi horizontal kanan-kiri
            targetRotY = normX * 4;         // Sentuhan kedalaman sudut pandang halus

            startPhysicsLoop();
        }

        // Global mousemove untuk tracking kursor mulus
        document.addEventListener('mousemove', (e) => {
            handleCursorMove(e.clientX, e.clientY);
        });

        document.addEventListener('mouseleave', () => {
            isHovered = false;
            targetRotZ = 0;
            targetTransX = 0;
            targetRotY = 0;
            startPhysicsLoop();
        });

        // Touch support di mobile devices (tap & swipe)
        const resetTouchSway = () => {
            isHovered = false;
            targetRotZ = 0;
            targetTransX = 0;
            targetRotY = 0;
            startPhysicsLoop();
        };

        heroLanyardScene.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                handleCursorMove(touch.clientX, touch.clientY);
            }
        }, { passive: true });

        heroLanyardScene.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                const touch = e.touches[0];
                handleCursorMove(touch.clientX, touch.clientY);
            }
        }, { passive: true });

        heroLanyardScene.addEventListener('touchend', resetTouchSway, { passive: true });
        heroLanyardScene.addEventListener('touchcancel', resetTouchSway, { passive: true });
    }

    // =============================================================
    // 8. CV DOWNLOAD LANGUAGE CHOOSER (NATIVE <dialog>)
    // =============================================================
    const downloadButtons = document.querySelectorAll('.btn-download');
    if (downloadButtons.length > 0) {
        const cvIdPath = resolveAssetPath('assets/cv/CV_ATS_Nur_Aulia_Karisma_Dewi_ID.pdf');
        const cvEnPath = resolveAssetPath('assets/cv/CV_ATS_Nur_Aulia_Karisma_Dewi_EN.pdf');

        let cvDialog = document.getElementById('cvDownloadDialog');
        if (!cvDialog) {
            cvDialog = document.createElement('dialog');
            cvDialog.id = 'cvDownloadDialog';
            cvDialog.className = 'cv-dialog';
            cvDialog.setAttribute('closedby', 'any');
            cvDialog.setAttribute('aria-labelledby', 'cvDialogTitle');
            cvDialog.innerHTML = `
                <div class="cv-dialog-header">
                    <div class="cv-dialog-title-wrap">
                        <span class="cv-dialog-badge"><i class="fa-solid fa-file-pdf"></i> Format ATS-Friendly</span>
                        <h1 id="cvDialogTitle" class="cv-dialog-title">Unduh Curriculum Vitae (CV)</h1>
                    </div>
                    <button type="button" class="modal-close cv-dialog-close" aria-label="Tutup dialog" autofocus>
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="cv-dialog-body">
                    <p class="cv-dialog-subtitle">Pilih versi bahasa CV ATS (PDF, 2 halaman) yang ingin Anda unduh atau pratinjau:</p>
                    <div class="cv-dialog-options">
                        <div class="cv-option-card">
                            <div class="cv-option-info">
                                <span class="cv-option-lang" aria-hidden="true">ID</span>
                                <div class="cv-option-text">
                                    <h2>Bahasa Indonesia</h2>
                                    <span class="cv-option-meta">Format ATS &bull; PDF (2 Halaman)</span>
                                </div>
                            </div>
                            <div class="cv-option-actions">
                                <a href="${cvIdPath}" target="_blank" rel="noopener noreferrer" class="cv-option-btn secondary" title="Pratinjau CV Bahasa Indonesia">
                                    <i class="fa-regular fa-eye"></i> Pratinjau
                                </a>
                                <a href="${cvIdPath}" download="CV_ATS_Nur_Aulia_Karisma_Dewi_ID.pdf" class="cv-option-btn primary">
                                    <i class="fa-solid fa-file-arrow-down"></i> Unduh
                                </a>
                            </div>
                        </div>
                        <div class="cv-option-card">
                            <div class="cv-option-info">
                                <span class="cv-option-lang is-en" aria-hidden="true">EN</span>
                                <div class="cv-option-text">
                                    <h2>Bahasa Inggris (English)</h2>
                                    <span class="cv-option-meta">Format ATS &bull; PDF (2 Halaman)</span>
                                </div>
                            </div>
                            <div class="cv-option-actions">
                                <a href="${cvEnPath}" target="_blank" rel="noopener noreferrer" class="cv-option-btn secondary" title="Pratinjau CV Bahasa Inggris">
                                    <i class="fa-regular fa-eye"></i> Pratinjau
                                </a>
                                <a href="${cvEnPath}" download="CV_ATS_Nur_Aulia_Karisma_Dewi_EN.pdf" class="cv-option-btn primary">
                                    <i class="fa-solid fa-file-arrow-down"></i> Unduh
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(cvDialog);

            const closeBtn = cvDialog.querySelector('.cv-dialog-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => cvDialog.close());
            }

            if (!('closedBy' in HTMLDialogElement.prototype)) {
                const outside = (e, dialog) => {
                    const r = dialog.getBoundingClientRect();
                    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
                };
                let pressedOutside = false;
                cvDialog.addEventListener('pointerdown', (e) => {
                    pressedOutside = outside(e, cvDialog);
                });
                cvDialog.addEventListener('pointerup', (e) => {
                    if (pressedOutside && outside(e, cvDialog)) {
                        cvDialog.close();
                    }
                });
            }
        }

        downloadButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                closeMobileSidebar();
                if (typeof cvDialog.showModal === 'function') {
                    cvDialog.showModal();
                } else {
                    window.open(cvIdPath, '_blank', 'noopener,noreferrer');
                }
            });
        });
    }
});
