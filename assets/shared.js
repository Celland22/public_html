/**
 * AI 스마트워크 2026학년도 2학기 포트폴리오 공통 네비게이션, 푸터 및 전역 BGM 관리 스크립트
 * 작성자: 20213528 이종건 (생명과학과 주전공 · 경영학과 복수전공)
 * 지도교수: 황현석 교수님 (한림대학교 경영대학)
 * 디자인 시스템: Clean Academic Portfolio
 */
(function () {
    'use strict';

    // 1. 간결하고 직관적인 메뉴 구조 (홈 | 강의 내용 | 실습 결과 | 기말 과제 | 음악 ON/OFF)
    const NAV_CONFIG = {
        singlesLeft: [
            { id: 'home', href: 'index.html', label: '홈' },
            { id: 'notes', href: 'notes.html', label: '강의 내용' }
        ],
        groups: [
            {
                id: 'ai-practice',
                label: '실습 결과',
                badge: '4종 실습',
                childIds: ['reports', 'agent', 'video', 'ebook-studio'],
                items: [
                    { id: 'reports', href: 'reports.html', label: '보고서·발표자료', desc: '글로벌 HR 보고서(18,193자) 및 슬라이드', icon: '📄' },
                    { id: 'agent', href: 'agent.html', label: 'AI 도구 활용', desc: 'Google GEMS 카드뉴스 & 파이썬 디버깅', icon: '🤖' },
                    { id: 'video', href: 'video.html', label: '이미지·영상 제작', desc: '캐릭터 시트, 20초 스타벅스컵, 모션', icon: '🎥' },
                    { id: 'ebook-studio', href: 'ebook/index.html', label: '전자책 제작', desc: '한국 메모리 반도체 3D Flipbook', icon: '📘' }
                ]
            },
            {
                id: 'final-project',
                label: '기말 과제',
                badge: 'PBL 04',
                highlight: true,
                childIds: ['p4-overview', 'data', 'p4-report', 'p4-media', 'p4-ebook', 'p4-downloads'],
                items: [
                    { id: 'p4-overview', href: 'data.html#p4-overview', label: '과제 개요', desc: '신선식품 폐기·품절 문제 정의 및 핵심 성과', icon: '🎯' },
                    { id: 'data', href: 'data.html#analysis', label: '데이터 분석', desc: '머신러닝 예측 비교 및 분석 그래프 7종', icon: '📊' },
                    { id: 'p4-report', href: 'data.html#report', label: '분석보고서', desc: 'Newsvendor 백테스트 및 최종 보고서', icon: '📄' },
                    { id: 'p4-media', href: 'p4-analysis/media.html', label: '영상 제작', desc: 'P4 AI 콘셉트 영상 및 제작 이미지', icon: '🎬' },
                    { id: 'p4-ebook', href: 'p4-analysis/index.html', label: '전자책', desc: '웹에서 읽기 · 책으로 읽기 (3D Flipbook)', icon: '📖' },
                    { id: 'p4-downloads', href: 'data.html#deliverables', label: '원본 자료', desc: '데이터 CSV, 파이썬 코드, 보고서 원문', icon: '💾' }
                ]
            }
        ],
        singlesRight: []
    };

    // 현재 위치 브레드크럼 매핑
    const BREADCRUMB_MAP = {
        'notes': [ { label: '홈', href: 'index.html' }, { label: '강의 내용' } ],
        'reports': [ { label: '홈', href: 'index.html' }, { label: '실습 결과' }, { label: '보고서·발표자료' } ],
        'agent': [ { label: '홈', href: 'index.html' }, { label: '실습 결과' }, { label: 'AI 도구 활용' } ],
        'video': [ { label: '홈', href: 'index.html' }, { label: '실습 결과' }, { label: '이미지·영상 제작' } ],
        'ebook-studio': [ { label: '홈', href: 'index.html' }, { label: '실습 결과' }, { label: '전자책 제작' } ],
        'data': [ { label: '홈', href: 'index.html' }, { label: '기말 과제', href: 'data.html#p4-overview' }, { label: '과제 개요 · 데이터 분석' } ],
        'p4-media': [ { label: '홈', href: 'index.html' }, { label: '기말 과제', href: 'data.html#p4-overview' }, { label: '영상 제작' } ],
        'p4-ebook': [ { label: '홈', href: 'index.html' }, { label: '기말 과제', href: 'data.html#p4-overview' }, { label: '전자책' } ]
    };

    // 전역 오디오 객체
    let globalAudio = null;
    let isBgmPlaying = false;
    let pausedByVideo = false;

    function initAudio() {
        if (!globalAudio) {
            globalAudio = new Audio();
            // 경로 안전망: 절대 경로 우선 및 상대 경로 백업
            const baseAudioPath = window.location.pathname.includes('/p4-analysis/') || window.location.pathname.includes('/ebook/')
                ? '../assets/audio/p4_ambient_bgm.wav'
                : 'assets/audio/p4_ambient_bgm.wav';
            globalAudio.src = baseAudioPath;
            globalAudio.loop = true;
            globalAudio.volume = 0.30; // 조용한 배경음악 음량
            globalAudio.preload = 'none';
        }
    }

    function updateBgmButtons(playing) {
        isBgmPlaying = playing;
        const btns = document.querySelectorAll('.global-bgm-toggle-btn');
        btns.forEach(btn => {
            btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
            if (playing) {
                btn.className = 'global-bgm-toggle-btn inline-flex items-center gap-1.5 rounded-full border border-blue-600 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 shadow-xs hover:bg-blue-100 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-600';
                btn.innerHTML = `
                    <span class="inline-block h-2 w-2 rounded-full bg-blue-600 animate-pulse" aria-hidden="true"></span>
                    <span aria-hidden="true">🔊</span>
                    <span>음악 ON</span>
                `;
            } else {
                btn.className = 'global-bgm-toggle-btn inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-slate-900';
                btn.innerHTML = `
                    <span aria-hidden="true">🔇</span>
                    <span>음악 OFF</span>
                `;
            }
        });
    }

    async function toggleGlobalBgm() {
        initAudio();
        if (isBgmPlaying) {
            globalAudio.pause();
            updateBgmButtons(false);
            localStorage.setItem('site_bgm_user_choice', 'off');
        } else {
            try {
                await globalAudio.play();
                updateBgmButtons(true);
                localStorage.setItem('site_bgm_user_choice', 'on');
            } catch (err) {
                console.warn('사용자 클릭 이전 자동재생 차단 또는 오디오 로딩 지연:', err);
                updateBgmButtons(false);
            }
        }
    }

    function setupMediaSync() {
        // 1) iframe postMessage 수신 (P4 Motion Effect 등)
        window.addEventListener('message', (event) => {
            if (!event.data || typeof event.data !== 'object') return;
            if (event.data.action === 'media_play') {
                if (globalAudio && !globalAudio.paused) {
                    globalAudio.pause();
                    pausedByVideo = true;
                    updateBgmButtons(false);
                }
            } else if (event.data.action === 'media_stop' || event.data.action === 'media_pause') {
                if (pausedByVideo && localStorage.getItem('site_bgm_user_choice') === 'on') {
                    if (globalAudio) {
                        globalAudio.play().then(() => {
                            updateBgmButtons(true);
                            pausedByVideo = false;
                        }).catch(() => {});
                    }
                }
            }
        });

        // 2) 페이지 내 HTML5 <video> 태그 재생 감지
        document.querySelectorAll('video').forEach((v) => {
            v.addEventListener('play', () => {
                if (globalAudio && !globalAudio.paused) {
                    globalAudio.pause();
                    pausedByVideo = true;
                    updateBgmButtons(false);
                }
            });
            v.addEventListener('pause', () => {
                const anyPlaying = Array.from(document.querySelectorAll('video')).some(x => !x.paused);
                if (!anyPlaying && pausedByVideo && localStorage.getItem('site_bgm_user_choice') === 'on') {
                    if (globalAudio) {
                        globalAudio.play().then(() => {
                            updateBgmButtons(true);
                            pausedByVideo = false;
                        }).catch(() => {});
                    }
                }
            });
            v.addEventListener('ended', () => {
                if (pausedByVideo && localStorage.getItem('site_bgm_user_choice') === 'on') {
                    if (globalAudio) {
                        globalAudio.play().then(() => {
                            updateBgmButtons(true);
                            pausedByVideo = false;
                        }).catch(() => {});
                    }
                }
            });
        });
    }

    function resolveHref(href) {
        if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//') || href.startsWith('#')) {
            return href;
        }
        const isSubdir = window.location.pathname.includes('/p4-analysis/') || window.location.pathname.includes('/ebook/');
        if (!isSubdir) return href;
        
        if (window.location.pathname.includes('/p4-analysis/')) {
            if (href.startsWith('p4-analysis/')) {
                return href.replace('p4-analysis/', '');
            }
            return '../' + href;
        }
        if (window.location.pathname.includes('/ebook/')) {
            if (href.startsWith('ebook/')) {
                return href.replace('ebook/', '');
            }
            return '../' + href;
        }
        return '../' + href;
    }

    function renderNavigation() {
        const navContainer = document.getElementById('site-nav');
        if (!navContainer) return;

        const activeId = document.body.dataset.page || 'home';

        // 1) 좌측 단일 메뉴 (홈)
        const leftSinglesHtml = NAV_CONFIG.singlesLeft.map(item => {
            const isActive = item.id === activeId;
            return `
                <a href="${resolveHref(item.href)}" class="rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive ? 'bg-slate-900 text-white font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }">
                    ${item.label}
                </a>
            `;
        }).join('');

        // 2) 드롭다운 메뉴 그룹 (기말 프로젝트 & AI 실습 아카이브)
        const groupsHtml = NAV_CONFIG.groups.map(group => {
            const hasActiveChild = group.childIds.includes(activeId);
            const isHighlight = group.highlight;

            const itemsList = group.items.map(child => {
                const isChildActive = child.id === activeId;
                return `
                    <a href="${resolveHref(child.href)}" class="flex items-start gap-3 rounded-xl p-2.5 transition-colors ${
                        isChildActive ? 'bg-blue-50/80 text-blue-900 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                    }">
                        <span class="mt-0.5 text-base shrink-0" aria-hidden="true">${child.icon}</span>
                        <div class="min-w-0 flex-1">
                            <div class="text-[13px] font-semibold ${isChildActive ? 'text-blue-700' : 'text-slate-900'} leading-snug">${child.label}</div>
                            <div class="text-[11px] text-slate-500 font-normal leading-relaxed mt-0.5">${child.desc}</div>
                        </div>
                    </a>
                `;
            }).join('');

            return `
                <div class="relative group" data-dropdown="${group.id}">
                    <button type="button" aria-haspopup="true" aria-expanded="false" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                        hasActiveChild
                            ? 'bg-slate-900 text-white font-semibold shadow-xs'
                            : isHighlight
                            ? 'bg-blue-50 text-blue-900 border border-blue-200/80 hover:bg-blue-100/70 font-semibold'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    }">
                        <span>${group.label}</span>
                        <svg class="h-3 w-3 transition-transform duration-200 group-hover:rotate-180 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true" focusable="false">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                    <!-- Dropdown Menu (Expanded Width: 320px with invisible hover bridge) -->
                    <div class="dropdown-menu absolute right-0 mt-2 w-80 origin-top-right rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl ring-1 ring-slate-950/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3">
                        <div class="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1 flex items-center justify-between">
                            <span>${group.label}</span>
                            <span class="text-[9px] font-normal text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">${group.badge}</span>
                        </div>
                        <div class="space-y-0.5">
                            ${itemsList}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // 3) 우측 단일 메뉴
        const rightSinglesHtml = NAV_CONFIG.singlesRight.map(item => {
            const isActive = item.id === activeId;
            return `
                <a href="${resolveHref(item.href)}" class="rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive ? 'bg-slate-900 text-white font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }">
                    ${item.label}
                </a>
            `;
        }).join('');

        // 4) 모바일 햄버거 메뉴 리스트
        const mobileGroupsHtml = NAV_CONFIG.groups.map(group => {
            const items = group.items.map(child => {
                const isChildActive = child.id === activeId;
                return `
                    <a href="${resolveHref(child.href)}" class="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium ${
                        isChildActive ? 'bg-blue-50 text-blue-900 font-semibold' : 'text-slate-600 hover:bg-slate-50'
                    }">
                        <span class="flex items-center gap-2"><span aria-hidden="true">${child.icon}</span> ${child.label}</span>
                        <span class="text-[11px] text-slate-400">열기 →</span>
                    </a>
                `;
            }).join('');

            return `
                <div class="pt-2.5 mt-2.5 border-t border-slate-100">
                    <div class="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        ${group.label} · ${group.badge}
                    </div>
                    <div class="space-y-1 mt-1">
                        ${items}
                    </div>
                </div>
            `;
        }).join('');

        navContainer.className = 'sticky top-0 z-50 no-print';
        navContainer.innerHTML = `
            <nav class="border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs">
                <div class="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
                    <!-- Brand -->
                    <a href="${resolveHref('index.html')}" class="flex min-w-0 items-center gap-2 sm:gap-2.5 group">
                        <span class="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-[11px] font-bold tracking-tight text-white shadow-xs group-hover:bg-blue-600 transition-colors">
                            AI
                        </span>
                        <div class="min-w-0 leading-tight">
                            <div class="flex items-center gap-1.5">
                                <span class="text-[13px] sm:text-sm font-bold text-slate-900 tracking-tight truncate">AI SMARTWORK</span>
                                <span class="text-[10px] font-semibold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200/80 shrink-0">2026-2</span>
                            </div>
                            <span class="block text-[10px] sm:text-[11px] font-normal text-slate-500 truncate">생명과학 · 경영학 | 20213528 이종건</span>
                        </div>
                    </a>

                    <!-- Desktop Menu -->
                    <div class="hidden items-center gap-1.5 lg:flex shrink-0">
                        ${leftSinglesHtml}
                        ${groupsHtml}
                        ${rightSinglesHtml}
                    </div>

                    <!-- Right Area: Global Music Button & Mobile Hamburger -->
                    <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
                        <!-- 전역 배경음악 토글 버튼 (PC & 모바일 공통) -->
                        <button type="button" class="global-bgm-toggle-btn inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2 py-1 sm:px-2.5 text-[11px] sm:text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-slate-900" aria-label="배경음악 토글" aria-pressed="false" title="배경음악 켜기/끄기">
                            <span aria-hidden="true">🔇</span>
                            <span>음악 OFF</span>
                        </button>

                        <button id="mobile-menu-btn" type="button" aria-label="모바일 메뉴 열기" class="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5 sm:p-2 text-slate-700 hover:bg-slate-50 lg:hidden focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Mobile Menu Container -->
                <div id="mobile-menu" class="hidden border-t border-slate-100 bg-white px-4 py-3 lg:hidden shadow-lg max-h-[80vh] overflow-y-auto">
                    <div class="space-y-1">
                        <a href="${resolveHref('index.html')}" class="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium ${
                            activeId === 'home' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:bg-slate-100'
                        }">
                            <span>홈</span>
                            <span class="text-xs opacity-50">→</span>
                        </a>
                        <a href="${resolveHref('notes.html')}" class="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium ${
                            activeId === 'notes' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-700 hover:bg-slate-100'
                        }">
                            <span>강의 내용 (9개 주제)</span>
                            <span class="text-xs opacity-50">→</span>
                        </a>
                        ${mobileGroupsHtml}
                    </div>
                </div>
            </nav>
        `;

        // Mobile Menu Toggle
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        if (btn && menu) {
            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
            });
        }

        // Desktop Dropdown Click Support & Keyboard Access
        document.querySelectorAll('[data-dropdown]').forEach(dd => {
            const dropBtn = dd.querySelector('button');
            const dropMenu = dd.querySelector('.dropdown-menu');
            if (dropBtn && dropMenu) {
                dropBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const isShown = !dropMenu.classList.contains('invisible');
                    // Close others first
                    document.querySelectorAll('.dropdown-menu').forEach(m => {
                        m.classList.add('invisible');
                        m.classList.remove('opacity-100');
                    });
                    if (!isShown) {
                        dropMenu.classList.remove('invisible');
                        dropMenu.classList.add('opacity-100');
                        dropBtn.setAttribute('aria-expanded', 'true');
                    } else {
                        dropBtn.setAttribute('aria-expanded', 'false');
                    }
                });
            }
        });

        // Close dropdowns on outside click
        document.addEventListener('click', () => {
            document.querySelectorAll('.dropdown-menu').forEach(m => {
                m.classList.add('invisible');
                m.classList.remove('opacity-100');
            });
            document.querySelectorAll('[data-dropdown] button').forEach(b => {
                b.setAttribute('aria-expanded', 'false');
            });
        });

        // Accessibility: Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (menu && !menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                }
                document.querySelectorAll('.dropdown-menu').forEach(m => {
                    m.classList.add('invisible');
                    m.classList.remove('opacity-100');
                });
            }
        });

        // BGM Toggle Event Listeners
        document.querySelectorAll('.global-bgm-toggle-btn').forEach(b => {
            b.addEventListener('click', toggleGlobalBgm);
        });

        // 자동 복원 시도 (사용자가 이전에 ON으로 설정해둔 경우)
        if (localStorage.getItem('site_bgm_user_choice') === 'on') {
            initAudio();
            globalAudio.play().then(() => {
                updateBgmButtons(true);
            }).catch(() => {
                // 브라우저 정책으로 차단된 경우 가짜 ON 대신 OFF 표시를 유지하여 사용자가 직접 클릭하도록 유도
                updateBgmButtons(false);
            });
        }

        setupMediaSync();
    }

    function renderFooter() {
        const footerContainer = document.getElementById('site-footer');
        if (!footerContainer) return;

        footerContainer.innerHTML = `
            <footer class="border-t border-slate-200/80 bg-white py-12 text-xs text-slate-600 no-print">
                <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div class="grid grid-cols-1 gap-8 md:grid-cols-12">
                        <div class="md:col-span-4 space-y-3">
                            <div class="flex items-center gap-2">
                                <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">AI</span>
                                <span class="font-bold text-slate-900 text-sm">AI 스마트워크 학기 포트폴리오</span>
                            </div>
                            <p class="text-slate-500 leading-relaxed text-xs">
                                한림대학교 2026학년도 2학기 AI 스마트워크 과목의 수업 내용과 실습 결과물을 정리한 포트폴리오입니다.
                                모든 내용은 실제 제공된 강의자료 및 작성된 보고서·데이터 파일을 근거로 정리되었습니다.
                            </p>
                            <p class="font-mono text-[11px] text-slate-500">
                                지도교수: 황현석 교수님 (경영대학)<br>
                                작성자: 20213528 이종건 (생명과학과 · 경영학과)
                            </p>
                        </div>
                        <div class="md:col-span-3 space-y-2">
                            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">강의 내용</h4>
                            <ul class="space-y-1 text-slate-500">
                                <li><a href="${resolveHref('notes.html#ai-genai')}" class="hover:text-blue-600 transition">1. AI와 생성형 AI</a></li>
                                <li><a href="${resolveHref('notes.html#prompt-engineering')}" class="hover:text-blue-600 transition">2. 프롬프트 엔지니어링</a></li>
                                <li><a href="${resolveHref('notes.html#ai-tools')}" class="hover:text-blue-600 transition">3. 생성형 AI 도구</a></li>
                                <li><a href="${resolveHref('notes.html#notebooklm')}" class="hover:text-blue-600 transition">4. NotebookLM</a></li>
                                <li><a href="${resolveHref('notes.html#report-generation')}" class="hover:text-blue-600 transition">5. 보고서 작성</a></li>
                                <li><a href="${resolveHref('notes.html#research-analysis')}" class="hover:text-blue-600 transition">6. 자료 조사 및 분석</a></li>
                                <li><a href="${resolveHref('notes.html#data-analysis')}" class="hover:text-blue-600 transition">7. 데이터 분석</a></li>
                                <li><a href="${resolveHref('notes.html#image-video')}" class="hover:text-blue-600 transition">8. 이미지·영상 제작</a></li>
                                <li><a href="${resolveHref('notes.html#bgm-generation')}" class="hover:text-blue-600 transition">9. 배경음악 제작</a></li>
                            </ul>
                        </div>
                        <div class="md:col-span-2 space-y-2">
                            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">실습 결과</h4>
                            <ul class="space-y-1.5 text-slate-500">
                                <li><a href="${resolveHref('reports.html')}" class="hover:text-blue-600 transition">보고서·발표자료</a></li>
                                <li><a href="${resolveHref('agent.html')}" class="hover:text-blue-600 transition">AI 도구 활용</a></li>
                                <li><a href="${resolveHref('video.html')}" class="hover:text-blue-600 transition">이미지·영상 제작</a></li>
                                <li><a href="${resolveHref('ebook/index.html')}" class="hover:text-blue-600 transition">전자책 제작</a></li>
                            </ul>
                        </div>
                        <div class="md:col-span-3 space-y-2">
                            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider">기말 과제</h4>
                            <ul class="space-y-1.5 text-slate-500">
                                <li><a href="${resolveHref('data.html#p4-overview')}" class="hover:text-blue-600 transition">과제 개요</a></li>
                                <li><a href="${resolveHref('data.html#analysis')}" class="hover:text-blue-600 transition">데이터 분석</a></li>
                                <li><a href="${resolveHref('data.html#report')}" class="hover:text-blue-600 transition">분석보고서</a></li>
                                <li><a href="${resolveHref('p4-analysis/media.html')}" class="hover:text-blue-600 transition">영상 제작</a></li>
                                <li><a href="${resolveHref('p4-analysis/index.html')}" class="hover:text-blue-600 transition">전자책</a></li>
                                <li><a href="${resolveHref('data.html#deliverables')}" class="hover:text-blue-600 transition">원본 자료</a></li>
                            </ul>
                            <div class="pt-2 flex flex-wrap gap-2 text-[11px]">
                                <a href="${resolveHref('CONTENT_SOURCES.md')}" target="_blank" class="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700 hover:bg-slate-100">근거 자료 명세서 ↗</a>
                                <a href="${resolveHref('CV_Jonggeon_Lee.docx')}" download class="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-slate-700 hover:bg-slate-100">이종건 CV ↓</a>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
                        <span>© 2026 이종건 (한림대학교). 수업 과제물 포트폴리오.</span>
                        <span>AI 스마트워크 (지도교수 황현석)</span>
                    </div>
                </div>
            </footer>
        `;
    }

    function renderBreadcrumb() {
        const activeId = document.body.dataset.page;
        if (!activeId || activeId === 'home') return;
        const crumbs = BREADCRUMB_MAP[activeId];
        if (!crumbs || crumbs.length === 0) return;

        let container = document.getElementById('site-breadcrumb');
        if (!container) {
            container = document.createElement('div');
            container.id = 'site-breadcrumb';
            const nav = document.getElementById('site-nav');
            if (nav && nav.nextSibling) {
                nav.parentNode.insertBefore(container, nav.nextSibling);
            } else if (nav) {
                nav.parentNode.appendChild(container);
            }
        }
        if (!container) return;

        const crumbsHtml = crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            if (crumb.href && !isLast) {
                return `<a href="${resolveHref(crumb.href)}" class="text-slate-500 hover:text-slate-900 transition">${crumb.label}</a>`;
            }
            return `<span class="${isLast ? 'font-semibold text-slate-800' : 'text-slate-500'}">${crumb.label}</span>`;
        }).join('<span class="text-slate-300 mx-1" aria-hidden="true">&gt;</span>');

        container.className = 'border-b border-slate-100 bg-slate-50/70 text-slate-500 no-print';
        container.innerHTML = `
            <div class="mx-auto max-w-6xl px-4 py-2 sm:px-6 lg:px-8">
                <nav aria-label="현재 위치" class="flex items-center text-[11px]">
                    ${crumbsHtml}
                </nav>
            </div>
        `;
    }

    function renderP4Subnav() {
        const activeId = document.body.dataset.page;
        if (!['data', 'p4-media', 'p4-ebook'].includes(activeId)) return;

        const P4_ITEMS = [
            { key: 'p4-overview', label: '과제 개요', href: 'data.html#p4-overview' },
            { key: 'analysis', label: '데이터 분석', href: 'data.html#analysis' },
            { key: 'report', label: '분석보고서', href: 'data.html#report' },
            { key: 'p4-media', label: '영상 제작', href: 'p4-analysis/media.html' },
            { key: 'p4-ebook', label: '전자책', href: 'p4-analysis/index.html' },
            { key: 'deliverables', label: '원본 자료', href: 'data.html#deliverables' }
        ];

        function getActiveKey() {
            if (activeId === 'p4-media') return 'p4-media';
            if (activeId === 'p4-ebook') return 'p4-ebook';
            const h = (window.location.hash || '').replace('#', '');
            if (['p4-overview', 'analysis', 'report', 'deliverables'].includes(h)) return h;
            return 'p4-overview';
        }

        let container = document.getElementById('site-p4-subnav');
        if (!container) {
            container = document.createElement('div');
            container.id = 'site-p4-subnav';
            const anchor = document.getElementById('site-breadcrumb') || document.getElementById('site-nav');
            if (anchor && anchor.nextSibling) {
                anchor.parentNode.insertBefore(container, anchor.nextSibling);
            } else if (anchor) {
                anchor.parentNode.appendChild(container);
            }
        }
        if (!container) return;

        function paint() {
            const currentKey = getActiveKey();
            const linksHtml = P4_ITEMS.map(item => {
                const isActive = item.key === currentKey;
                return `
                    <a href="${resolveHref(item.href)}" data-p4-key="${item.key}" class="p4-subnav-link whitespace-nowrap text-center rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs font-medium transition ${
                        isActive
                            ? 'bg-blue-700 text-white font-semibold shadow-xs'
                            : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }">
                        ${item.label}
                    </a>
                `;
            }).join('');

            container.className = 'border-b border-blue-100 bg-blue-50/50 no-print';
            container.innerHTML = `
                <div class="mx-auto max-w-6xl px-4 py-2 sm:px-6 lg:px-8">
                    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span class="text-[11px] font-bold text-blue-900 tracking-tight whitespace-nowrap flex items-center gap-1.5">
                            <span class="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                            <span>기말 과제 (PBL 04)</span>
                        </span>
                        <nav aria-label="기말 과제 이동 메뉴" class="grid grid-cols-3 sm:flex sm:flex-wrap sm:items-center gap-1.5">
                            ${linksHtml}
                        </nav>
                    </div>
                </div>
            `;
        }

        paint();
        if (activeId === 'data') {
            window.addEventListener('hashchange', paint);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            renderNavigation();
            renderFooter();
            renderBreadcrumb();
            renderP4Subnav();
        });
    } else {
        renderNavigation();
        renderFooter();
        renderBreadcrumb();
        renderP4Subnav();
    }
})();
