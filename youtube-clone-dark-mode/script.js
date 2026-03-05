document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const videoGrid = document.getElementById('video-grid');
    const chips = document.querySelectorAll('.chip');

    // --- My custom Feature ---
    const avatarBtn = document.getElementById('avatar-btn');
    const modalOverlay = document.getElementById('profile-modal-overlay');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const saveProfileBtn = document.getElementById('save-profile-btn');
    const loginPageBtn = document.getElementById('login-page-btn');
    const editNameInput = document.getElementById('edit-name');
    const editUsernameInput = document.getElementById('edit-username');

    if (avatarBtn && modalOverlay) {
        avatarBtn.addEventListener('click', () => {
            modalOverlay.classList.add('active');
        });
    }

    if (closeModalBtn && modalOverlay) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', () => {
            // In a real app, this would save to a backend.
            // For now, i just let it close the modal as the inputs keep their state.
            modalOverlay.classList.remove('active');
        });
    }

    if (loginPageBtn) {
        loginPageBtn.addEventListener('click', () => {
            // So that it simulate logout/redirect
            alert('Redirecting to login page...');
            // which is window.location.href = '/login.html'; 
        });
    }

    // --- sidebar sidebar sidebar ---
    menuBtn.addEventListener('click', () => {
        if (window.innerWidth < 1100) { // made the breakpoint to match the CSS logic better.
            sidebar.classList.toggle('open');
        } else {
            sidebar.classList.toggle('collapsed');
            
            if (sidebar.classList.contains('collapsed')) {
                mainContent.style.marginLeft = '72px';
            } else {
                mainContent.style.marginLeft = '240px';
            }
        }
    });

    // --- how the search works---
    const performSearch = () => {
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            const filtered = allVideos.filter(v => 
                v.title.toLowerCase().includes(query) || 
                v.channel.toLowerCase().includes(query)
            );
            renderContent(filtered);
        } else {
            renderContent(allVideos);
        }
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('input', performSearch); // this wht makes it a real time updating search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // --- a little notification button animation, no big deal ---
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            notificationBtn.classList.toggle('active');
            const svgPath = notificationBtn.querySelector('path');
            if (notificationBtn.classList.contains('active')) {
                // solid when clicked
                svgPath.setAttribute('d', 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z');
            } else {
                // outlined when unclicked
                svgPath.setAttribute('d', 'M10 20h4c0 1.1-.9 2-2 2s-2-.9-2-2zm10-2.65V19H4v-1.65l2-1.88v-5.15c0-2.92 1.56-5.22 4-5.98V3.96c0-1.42 1.49-2.5 2.99-1.76.65.32 1.01 1.03 1.01 1.76v.39c2.44.75 4 3.06 4 5.98v5.15l2 1.87zm-1 .42l-2-1.88v-5.47c0-2.47-1.19-4.36-3.13-5.1-1.26-.53-2.64-.5-3.84.03C8.15 6.11 7 7.99 7 10.42v5.47l-2 1.88V18h14v-.23z');
            }
        });
    }

    // --- the filter Logic ---
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            // by default remove active class from all
            chips.forEach(c => c.classList.remove('active'));
            // added an active class to clicked state
            chip.classList.add('active');
            
            const filter = chip.getAttribute('data-filter');
            
            if (filter === 'All') {
                renderContent(allVideos);
            } else {
                const filtered = allVideos.filter(v => v.category === filter);
                renderContent(filtered);
            }
        });
    });

    const categories = ['Gaming', 'Music', 'Live', 'Computers', 'Programming', 'Podcasts', 'News', 'Recently uploaded', 'New to you'];
    
    const generateVideos = (count) => {
        const videos = [];
        const baseVideos = [
            {
                title: "Building a YouTube Clone in HTML & CSS",
                channel: "Dave - Zaio Tutor",
                views: "1.2M views",
                time: "1 year ago",
                duration: "45:20",
                thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Programming"
            },
            {
                title: "Lofi Hip Hop Radio - Beats to Relax/Study to",
                channel: "Lofi Girl",
                views: "55k watching",
                time: "LIVE",
                duration: "LIVE",
                thumbnail: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Music"
            },
            {
                title: "Podcast and Chill with MacG: Episode 500",
                channel: "MacG",
                views: "500K views",
                time: "2 days ago",
                duration: "1:30:05",
                thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Podcasts"
            },
            {
                title: "MacBook Pro M4 Review: The Best Laptop?",
                channel: "MKBHD",
                views: "2.1M views",
                time: "2 days ago",
                duration: "15:30",
                thumbnail: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Computers"
            },
            {
                title: "Top 10 Places To Visit In 2026",
                channel: "Travel Guide",
                views: "890K views",
                time: "2 weeks ago",
                duration: "12:45",
                thumbnail: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "News"
            },
            {
                title: "How to Cook the Perfect Steak",
                channel: "Gordon Ramsay",
                views: "15M views",
                time: "3 years ago",
                duration: "8:30",
                thumbnail: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Recently uploaded"
            },
            {
                title: "SpaceX Starship Launch Highlights",
                channel: "SpaceX",
                views: "5.4M views",
                time: "2 days ago",
                duration: "15:10",
                thumbnail: "https://images.unsplash.com/photo-1517976487492-5750f3195933?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "News"
            },
            {
                title: "Learn React In 30 Minutes",
                channel: "Coding Addict",
                views: "340K views",
                time: "5 months ago",
                duration: "29:59",
                thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Programming"
            },
            {
                title: "The Future of AI - Documentary",
                channel: "Tech Vision",
                views: "1.1M views",
                time: "1 month ago",
                duration: "42:15",
                thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Computers"
            },
            {
                title: "Minimalist Desk Setup Tour 2026",
                channel: "Tech Source",
                views: "750K views",
                time: "3 weeks ago",
                duration: "14:20",
                thumbnail: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Computers"
            },
            {
                title: "Why I Quit My Job at Google",
                channel: "Ex-Googler",
                views: "3.5M views",
                time: "1 year ago",
                duration: "18:45",
                thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "New to you"
            },
            {
                title: "Best Street Food in Tokyo",
                channel: "Food Ranger",
                views: "9.1M views",
                time: "2 years ago",
                duration: "22:10",
                thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Live"
            },
            {
                title: "Open Chats Podcast: The Untold Truth",
                channel: "Open Chats",
                views: "120K views",
                time: "1 week ago",
                duration: "55:20",
                thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Podcasts"
            },
            {
                title: "Trevor Noah: I Wish You Would - Official Trailer",
                channel: "Trevor Noah",
                views: "2.5M views",
                time: "3 days ago",
                duration: "02:45",
                thumbnail: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "New to you"
            },
            {
                title: "The Kiffness - Ievan Polkka (Cat Vibing To Street Drummer)",
                channel: "The Kiffness",
                views: "15M views",
                time: "2 years ago",
                duration: "03:10",
                thumbnail: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                avatar: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
                category: "Music"
            }
        ];

        // since i can't add 40+ videos like the real yotube, on my faketube i duplicated and randomized the existing few search results for an 40+ video search results experience to the marker
        for (let i = 0; i < count; i++) {
            const base = baseVideos[i % baseVideos.length];
            videos.push({
                ...base,
                id: i,
                title: base.title,
                isNew: i % 2 !== 0,
                views: `${Math.floor(Math.random() * 900) + 10}K views`
            });
        }
        return videos;
    };

    const allVideos = generateVideos(40); // my other custom feature was FakeTube Shorts :) , coz why not

    const mockShorts = [
        { title: "Crazy Minecraft Trick! 😱", views: "1.2M views", img: "https://images.unsplash.com/photo-1599658880436-c61792e70672?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
        { title: "Satisfying Slime ASMR", views: "500K views", img: "https://images.unsplash.com/photo-1505253304499-671c55fb57fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
        { title: "Cat vs Cucumber 😂", views: "2.5M views", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
        { title: "Coding in 10s vs 10m", views: "800K views", img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
        { title: "Best Life Hack Ever?", views: "3M views", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
        { title: "Wait for it... 🤯", views: "10M views", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
    ];

    // --- now let's render this shii ---
    const createVideoCard = (video) => `
        <div class="video-card">
            <div class="thumbnail-container">
                <img src="${video.thumbnail}" alt="${video.title}">
                ${video.isNew ? '<span class="new-badge">New</span>' : ''}
                <span class="duration-badge">${video.duration}</span>
            </div>
            <div class="video-info">
                <div class="channel-avatar">
                    <img src="${video.avatar}" alt="${video.channel}">
                </div>
                <div class="video-details">
                    <h3 class="video-title">${video.title}</h3>
                    <a href="#" class="channel-name">${video.channel}</a>
                    <div class="video-meta">
                        <span>${video.views}</span> • <span>${video.time}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    const createShortsShelf = () => `
        <div class="shorts-shelf">
            <div class="shorts-header">
                <svg class="shorts-icon" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" style="pointer-events: none; display: block;"><g><path d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25zm-.23 5.86l-8.5 4.5c-1.34.71-3.01.2-3.72-1.14-.71-1.34-.2-3.01 1.14-3.72l2.04-1.08v-1.21l-.69-.28-1.11-.46c-.99-.41-1.65-1.35-1.7-2.41-.05-1.06.52-2.06 1.46-2.56l8.5-4.5c1.34-.71 3.01-.2 3.72 1.14.71 1.34.2 3.01-1.14 3.72L15.5 9.26v1.21l1.8.74c.99.41 1.65 1.35 1.7 2.41.05 1.06-.52 2.06-1.46 2.56z"></path></g></svg>
                <span class="shorts-title">Shorts</span>
            </div>
            <div class="shorts-grid">
                ${mockShorts.map(short => `
                    <div class="shorts-card">
                        <div class="shorts-thumbnail">
                            <img src="${short.img}" alt="${short.title}">
                        </div>
                        <div class="shorts-details">
                            <h3>${short.title}</h3>
                            <div class="shorts-views">${short.views}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    const renderContent = (videos) => {
        let html = '';
        
        const insertIndex = 8;
        
        videos.forEach((video, index) => {
            if (index === insertIndex) {
                html += createShortsShelf();
            }
            html += createVideoCard(video);
        });

        // if we have fewer videos than the insert index, we append shorts at the end 
        if (videos.length <= insertIndex) {
             html += createShortsShelf();
        }

        videoGrid.innerHTML = html;
    };

    renderContent(allVideos);
});
