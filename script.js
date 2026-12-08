/* ==========================================================================
   Meta Market — Oziq-ovqat mahsulotlari onlayn do‘koni
   Texnologiyalar: JavaScript (ES6) + jQuery
   ========================================================================== */

$(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. KATEGORIYALAR RO‘YXATI
       ---------------------------------------------------------------------- */
    const CATEGORIES = [
        { id: 'all', name: 'Barcha mahsulotlar', icon: 'fas fa-th-large' },
        { id: 'sut-mahsulotlari', name: 'Sut va sut mahsulotlari', icon: 'fas fa-cheese' },
        { id: 'gosht', name: 'Go‘sht mahsulotlari', icon: 'fas fa-drumstick-bite' },
        { id: 'sabzavotlar', name: 'Sabzavotlar', icon: 'fas fa-carrot' },
        { id: 'mevalar', name: 'Mevalar', icon: 'fas fa-apple-alt' },
        { id: 'ichimliklar', name: 'Ichimliklar', icon: 'fas fa-wine-bottle' },
        { id: 'non-un', name: 'Non va un mahsulotlari', icon: 'fas fa-bread-slice' },
        { id: 'shirinliklar', name: 'Shirinliklar', icon: 'fas fa-cookie-bite' }
    ];

    /* ----------------------------------------------------------------------
       2. MAHSULOTLAR KATALOGI
       Narxlar, nomlar va rasmlarni shu yerdan osongina o‘zgartirish mumkin.
       unitType turlari:
         - 'liter'       : 0.5, 1, 1.5, 2 litr + qo‘lda kiritish
         - 'kg'          : 0.5, 1, 1.5, 2 kg + qo‘lda kiritish
         - 'weight_gram' : kg yoki gramm (500g = 0.5kg) + qo‘lda kiritish
         - 'piece'       : 1, 2, 3 dona + qo‘lda kiritish
       ---------------------------------------------------------------------- */
    const PRODUCTS = [
        // 1. Sut va sut mahsulotlari
        {
            id: 1,
            name: 'Sut',
            category: 'sut-mahsulotlari',
            price: 12000,
            unit: 'litr',
            unitType: 'liter',
            description: 'Tabiiy, yangi sog‘ilgan sigir suti, 3.2% yog‘li.',
            image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 2,
            name: 'Qatiq',
            category: 'sut-mahsulotlari',
            price: 14000,
            unit: 'litr',
            unitType: 'liter',
            description: 'Uy sharoitida ivitilgan quyuq va mazali tabiiy qatiq.',
            image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 3,
            name: 'Kefir',
            category: 'sut-mahsulotlari',
            price: 13500,
            unit: 'litr',
            unitType: 'liter',
            description: 'Hazm qilish uchun foydali, 2.5% yog‘li yangi kefir.',
            image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 4,
            name: 'Pishloq',
            category: 'sut-mahsulotlari',
            price: 85000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Yuqori sifatli qattiq golland pishlog‘i, nonushta uchun ideal.',
            image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 5,
            name: 'Sariyog‘',
            category: 'sut-mahsulotlari',
            price: 92000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: '82.5% yog‘lilikdagi tabiiy qaymoqli sariyog‘.',
            image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 6,
            name: 'Tvorog',
            category: 'sut-mahsulotlari',
            price: 38000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Oqsilga boy, yumshoq va yangi donador tvorog.',
            image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },

        // 2. Go‘sht mahsulotlari
        {
            id: 7,
            name: 'Mol go‘shti',
            category: 'gosht',
            price: 95000,
            unit: 'kg',
            unitType: 'kg',
            description: 'Halol, yangi so‘yilgan yumshoq lahm mol go‘shti.',
            image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 8,
            name: 'Qo‘y go‘shti',
            category: 'gosht',
            price: 105000,
            unit: 'kg',
            unitType: 'kg',
            description: 'Palov va kabob uchun saralangan yangi qo‘y go‘shti.',
            image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 9,
            name: 'Tovuq go‘shti',
            category: 'gosht',
            price: 36000,
            unit: 'kg',
            unitType: 'kg',
            description: 'Halol va parhezbop yangi tovuq go‘shti (file va son).',
            image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 10,
            name: 'Qiyma',
            category: 'gosht',
            price: 98000,
            unit: 'kg',
            unitType: 'kg',
            description: 'Toza mol go‘shtidan yangi tortilgan sifatli qiyma.',
            image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },

        // 3. Sabzavotlar
        {
            id: 11,
            name: 'Kartoshka',
            category: 'sabzavotlar',
            price: 7000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Saralangan, toza va mazali mahalliy kartoshka.',
            image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 12,
            name: 'Piyoz',
            category: 'sabzavotlar',
            price: 5500,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Yangi hosil quruq va shirali sariq piyoz.',
            image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 13,
            name: 'Sabzi',
            category: 'sabzavotlar',
            price: 6500,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Shirin va qarsildoq qizil sabzi, osh va salatlar uchun.',
            image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 14,
            name: 'Pomidor',
            category: 'sabzavotlar',
            price: 18000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Pishgan, sersuv va xushbo‘y pushti-qizil pomidor.',
            image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 15,
            name: 'Bodring',
            category: 'sabzavotlar',
            price: 14000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Yangi uzilgan, qarsildoq va xushbo‘y issiqxona bodringi.',
            image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 16,
            name: 'Karam',
            category: 'sabzavotlar',
            price: 6000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Yangi, zich va sersuv oq boshli karam.',
            image: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },

        // 4. Mevalar
        {
            id: 17,
            name: 'Olma',
            category: 'mevalar',
            price: 15000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Shirin, qarsildoq va vitaminlarga boy qizil olma.',
            image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 18,
            name: 'Banan',
            category: 'mevalar',
            price: 24000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Ekvadorning yetilgan, shirin va sariq bananlari.',
            image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 19,
            name: 'Apelsin',
            category: 'mevalar',
            price: 26000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'C vitaminiga boy, sersuv va xushbo‘y apelsin.',
            image: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 20,
            name: 'Uzum',
            category: 'mevalar',
            price: 22000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Bog‘dan yangi uzilgan shirin va donador uzum.',
            image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 21,
            name: 'Nok',
            category: 'mevalar',
            price: 25000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Yumshoq, xushbo‘y va juda shirin saralangan nok.',
            image: 'https://images.unsplash.com/photo-1514756331096-242fdeb70d4a?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 22,
            name: 'Mandarin',
            category: 'mevalar',
            price: 28000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Po‘sti oson archiladigan, shirin va danaksiz mandarin.',
            image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },

        // 5. Ichimliklar
        {
            id: 23,
            name: 'Suv',
            category: 'ichimliklar',
            price: 5000,
            unit: 'litr',
            unitType: 'liter',
            description: 'Tabiiy tog‘ buloqlaridan olingan toza gazsiz ichimlik suvi.',
            image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 24,
            name: 'Sharbat',
            category: 'ichimliklar',
            price: 16000,
            unit: 'litr',
            unitType: 'liter',
            description: '100% tabiiy mevalardan tayyorlangan vitaminli sharbat.',
            image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 25,
            name: 'Gazlangan ichimliklar',
            category: 'ichimliklar',
            price: 11000,
            unit: 'litr',
            unitType: 'liter',
            description: 'Salqin va tetiklantiruvchi gazlangan salqin ichimlik.',
            image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 26,
            name: 'Kompot',
            category: 'ichimliklar',
            price: 18000,
            unit: 'litr',
            unitType: 'liter',
            description: 'Olcha va quruq mevalardan tayyorlangan uy kompoti.',
            image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },

        // 6. Non va un mahsulotlari
        {
            id: 27,
            name: 'Non',
            category: 'non-un',
            price: 5000,
            unit: 'dona',
            unitType: 'piece',
            description: 'Tandirdan yangi chiqqan issiq va xushbo‘y patir non.',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
            bestseller: true
        },
        {
            id: 28,
            name: 'Un',
            category: 'non-un',
            price: 11000,
            unit: 'kg',
            unitType: 'kg',
            description: 'Oliy navli, oppoq bug‘doy uni — pishiriqlar uchun a’lo.',
            image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 29,
            name: 'Guruch',
            category: 'non-un',
            price: 22000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Oshbop, toza va donador lazer navli sifatli guruch.',
            image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 30,
            name: 'Makaron',
            category: 'non-un',
            price: 14000,
            unit: 'dona',
            unitType: 'piece',
            description: 'Qattiq navli bug‘doydan tayyorlangan sifatli makaron (500g qadoq).',
            image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },

        // 7. Shirinliklar
        {
            id: 31,
            name: 'Shokolad',
            category: 'shirinliklar',
            price: 18000,
            unit: 'dona',
            unitType: 'piece',
            description: 'Tabiiy kakaoli yumshoq sutli shokolad plitkasi.',
            image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 32,
            name: 'Pechenye',
            category: 'shirinliklar',
            price: 32000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Choy bilan ichish uchun yangi pishirilgan qumoq pechenye.',
            image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 33,
            name: 'Konfet',
            category: 'shirinliklar',
            price: 48000,
            unit: 'kg',
            unitType: 'weight_gram',
            description: 'Shokoladli va yong‘oqli assorti shirin konfetlar.',
            image: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        },
        {
            id: 34,
            name: 'Tort',
            category: 'shirinliklar',
            price: 120000,
            unit: 'dona',
            unitType: 'piece',
            description: 'Bayram va oilaviy dasturxon uchun yangi kremli shokoladli tort.',
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
            bestseller: false
        }
    ];

    /* ----------------------------------------------------------------------
       3. HOLAT (STATE) VA LOCALSTORAGE
       ---------------------------------------------------------------------- */
    const CART_STORAGE_KEY = 'meta_market_cart_v1';

    const state = {
        activeCategory: 'all',
        searchQuery: '',
        sortBy: 'default',
        cart: loadCartFromStorage(),
        isSubmittingOrder: false,
        currentOrderToken: ''
    };

    function loadCartFromStorage() {
        try {
            const raw = localStorage.getItem(CART_STORAGE_KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            // Validate stored items against current PRODUCTS list
            return parsed
                .filter(function (item) {
                    return item && typeof item.productId === 'number' && Number(item.qty) > 0;
                })
                .map(function (item) {
                    const prod = getProductById(item.productId);
                    if (!prod) return null;
                    const cleanQty = normalizeQty(item.qty, prod.unitType);
                    return {
                        productId: prod.id,
                        qty: cleanQty
                    };
                })
                .filter(Boolean);
        } catch (err) {
            return [];
        }
    }

    function saveCartToStorage() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
        } catch (err) {
            // Storage quota or private mode fallback
        }
    }

    /* ----------------------------------------------------------------------
       4. YORDAMCHI FUNKSIYALAR (FORMATLASH VA HISOB-KITOB)
       ---------------------------------------------------------------------- */
    function getProductById(id) {
        return PRODUCTS.find(function (p) {
            return p.id === Number(id);
        });
    }

    function getCategoryName(catId) {
        const cat = CATEGORIES.find(function (c) {
            return c.id === catId;
        });
        return cat ? cat.name : 'Barcha mahsulotlar';
    }

    function formatPrice(amount) {
        const rounded = Math.round(Number(amount) || 0);
        return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
    }

    function formatNumber(num) {
        const n = Math.round(Number(num) * 1000) / 1000;
        return Number.isInteger(n) ? String(n) : String(n);
    }

    function normalizeQty(qty, unitType) {
        let val = parseFloat(qty);
        if (isNaN(val) || val <= 0) {
            return unitType === 'piece' ? 1 : 1;
        }
        if (unitType === 'piece') {
            return Math.max(1, Math.round(val));
        }
        val = Math.round(val * 1000) / 1000;
        return Math.max(0.05, val);
    }

    function calculateItemTotal(product, qtyInBaseUnit) {
        return Math.round(product.price * qtyInBaseUnit);
    }

    function formatQuantityLabel(qtyInBaseUnit, unit) {
        const clean = formatNumber(qtyInBaseUnit);
        return clean + ' ' + unit;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function generateOrderToken() {
        return 'ord_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    }

    function showToast(message, isError) {
        const $toast = $(
            '<div class="toast' + (isError ? ' toast-error' : '') + '">' +
                '<i class="fas ' + (isError ? 'fa-exclamation-circle' : 'fa-check-circle') + '"></i>' +
                '<span>' + escapeHtml(message) + '</span>' +
            '</div>'
        );
        $('#toastContainer').append($toast);
        setTimeout(function () {
            $toast.fadeOut(250, function () {
                $(this).remove();
            });
        }, 2800);
    }

    /* ----------------------------------------------------------------------
       5. KATEGORIYALARNI CHIZISH
       ---------------------------------------------------------------------- */
    function renderCategories() {
        const $grid = $('#categoriesGrid');
        const $pills = $('#categoryPills');
        $grid.empty();
        $pills.empty();

        CATEGORIES.forEach(function (cat) {
            const count = cat.id === 'all'
                ? PRODUCTS.length
                : PRODUCTS.filter(function (p) { return p.category === cat.id; }).length;

            const activeClass = state.activeCategory === cat.id ? ' active' : '';

            $grid.append(
                '<button type="button" class="category-card' + activeClass + '" data-category="' + cat.id + '">' +
                    '<span class="category-card-icon"><i class="' + cat.icon + '"></i></span>' +
                    '<span class="category-card-info">' +
                        '<strong>' + escapeHtml(cat.name) + '</strong>' +
                        '<span>' + count + ' ta mahsulot</span>' +
                    '</span>' +
                '</button>'
            );

            $pills.append(
                '<button type="button" class="category-pill' + activeClass + '" data-category="' + cat.id + '">' +
                    escapeHtml(cat.name) + ' (' + count + ')' +
                '</button>'
            );
        });
    }

    /* ----------------------------------------------------------------------
       6. MAHSULOT KARTOCHKASINI YARATISH (MIQDOR TANLASH BILAN)
       ---------------------------------------------------------------------- */
    function getPresetConfig(unitType, unitMode) {
        if (unitType === 'piece') {
            return {
                presets: [
                    { label: '1 dona', value: 1 },
                    { label: '2 dona', value: 2 },
                    { label: '3 dona', value: 3 }
                ],
                defaultValue: 1,
                step: '1',
                min: '1',
                suffix: 'dona',
                gridClass: 'presets-3'
            };
        }

        if (unitType === 'liter') {
            return {
                presets: [
                    { label: '0.5 l', value: 0.5 },
                    { label: '1 l', value: 1 },
                    { label: '1.5 l', value: 1.5 },
                    { label: '2 l', value: 2 }
                ],
                defaultValue: 1,
                step: '0.1',
                min: '0.1',
                suffix: 'litr',
                gridClass: ''
            };
        }

        if (unitType === 'weight_gram' && unitMode === 'gramm') {
            return {
                presets: [
                    { label: '500 g', value: 500 },
                    { label: '1000 g', value: 1000 },
                    { label: '1500 g', value: 1500 },
                    { label: '2000 g', value: 2000 }
                ],
                defaultValue: 1000,
                step: '50',
                min: '50',
                suffix: 'gramm',
                gridClass: ''
            };
        }

        // Default 'kg' or 'weight_gram' in 'kg' mode
        return {
            presets: [
                { label: '0.5 kg', value: 0.5 },
                { label: '1 kg', value: 1 },
                { label: '1.5 kg', value: 1.5 },
                { label: '2 kg', value: 2 }
            ],
            defaultValue: 1,
            step: '0.1',
            min: '0.1',
            suffix: 'kg',
            gridClass: ''
        };
    }

    function buildProductCardHtml(product) {
        const defaultMode = product.unitType === 'weight_gram' ? 'kg' : product.unit;
        const cfg = getPresetConfig(product.unitType, defaultMode);
        const initialTotal = calculateItemTotal(product, 1);
        const catShort = getCategoryName(product.category);

        const unitToggleHtml = product.unitType === 'weight_gram'
            ? '<div class="unit-toggle" role="group" aria-label="O‘lchov birligi">' +
                  '<button type="button" class="unit-toggle-btn active" data-unit-mode="kg">kg</button>' +
                  '<button type="button" class="unit-toggle-btn" data-unit-mode="gramm">gramm</button>' +
              '</div>'
            : '';

        const presetsHtml = cfg.presets.map(function (preset) {
            const isActive = preset.value === cfg.defaultValue ? ' active' : '';
            return '<button type="button" class="qty-preset-btn' + isActive + '" data-preset-val="' + preset.value + '">' +
                       preset.label +
                   '</button>';
        }).join('');

        return (
            '<article class="product-card" data-product-id="' + product.id + '" data-unit-type="' + product.unitType + '" data-unit-mode="' + defaultMode + '">' +
                '<div class="product-img-wrap">' +
                    '<img src="' + product.image + '" alt="' + escapeHtml(product.name) + '" class="product-img" loading="lazy">' +
                    (product.bestseller ? '<span class="product-badge"><i class="fas fa-fire"></i> Ommabop</span>' : '') +
                    '<span class="product-cat-tag">' + escapeHtml(catShort) + '</span>' +
                '</div>' +
                '<div class="product-body">' +
                    '<h3 class="product-name">' + escapeHtml(product.name) + '</h3>' +
                    '<p class="product-desc">' + escapeHtml(product.description) + '</p>' +
                    '<div class="product-unit-price">' +
                        formatPrice(product.price) + ' <span>/ ' + product.unit + '</span>' +
                    '</div>' +

                    '<div class="qty-selector">' +
                        '<div class="qty-selector-top">' +
                            '<span class="qty-label">Miqdorni tanlang:</span>' +
                            unitToggleHtml +
                        '</div>' +
                        '<div class="qty-presets ' + cfg.gridClass + '">' +
                            presetsHtml +
                        '</div>' +
                        '<div class="qty-custom-row">' +
                            '<div class="qty-input-group">' +
                                '<input type="number" class="qty-custom-input" value="' + cfg.defaultValue + '" min="' + cfg.min + '" step="' + cfg.step + '" aria-label="' + escapeHtml(product.name) + ' miqdori">' +
                                '<span class="qty-unit-suffix">' + cfg.suffix + '</span>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +

                    '<div class="product-calc-total">' +
                        '<span>Jami narxi:</span>' +
                        '<strong class="js-card-total">' + formatPrice(initialTotal) + '</strong>' +
                    '</div>' +

                    '<div class="product-actions">' +
                        '<button type="button" class="btn btn-secondary js-add-to-cart">' +
                            '<i class="fas fa-cart-plus"></i> Savatchaga' +
                        '</button>' +
                        '<button type="button" class="btn btn-primary js-buy-now">' +
                            '<i class="fas fa-bolt"></i> Sotib olish' +
                        '</button>' +
                    '</div>' +
                '</div>' +
            '</article>'
        );
    }

    function getCardSelectedBaseQty($card) {
        const unitType = $card.attr('data-unit-type');
        const unitMode = $card.attr('data-unit-mode');
        const rawVal = parseFloat($card.find('.qty-custom-input').val());

        if (isNaN(rawVal) || rawVal <= 0) {
            return 0;
        }

        if (unitType === 'weight_gram' && unitMode === 'gramm') {
            return Math.round((rawVal / 1000) * 1000) / 1000;
        }

        if (unitType === 'piece') {
            return Math.max(1, Math.round(rawVal));
        }

        return Math.round(rawVal * 1000) / 1000;
    }

    function updateCardCalculation($card) {
        const productId = Number($card.attr('data-product-id'));
        const product = getProductById(productId);
        if (!product) return;

        const baseQty = getCardSelectedBaseQty($card);
        const total = baseQty > 0 ? calculateItemTotal(product, baseQty) : 0;
        $card.find('.js-card-total').text(formatPrice(total));

        // Sync active preset highlight
        const currentInputVal = parseFloat($card.find('.qty-custom-input').val());
        $card.find('.qty-preset-btn').each(function () {
            const pVal = parseFloat($(this).attr('data-preset-val'));
            $(this).toggleClass('active', !isNaN(currentInputVal) && Math.abs(currentInputVal - pVal) < 0.0001);
        });
    }

    /* ----------------------------------------------------------------------
       7. ENG KO‘P SOTILADIGANLAR VA KATALOGNI CHIZISH
       ---------------------------------------------------------------------- */
    function renderBestsellers() {
        const $grid = $('#bestsellersGrid');
        $grid.empty();
        const bestsellers = PRODUCTS.filter(function (p) { return p.bestseller; }).slice(0, 8);
        bestsellers.forEach(function (product) {
            $grid.append(buildProductCardHtml(product));
        });
    }

    function renderCatalog() {
        let filtered = PRODUCTS.slice();

        if (state.activeCategory !== 'all') {
            filtered = filtered.filter(function (p) {
                return p.category === state.activeCategory;
            });
        }

        if (state.searchQuery.trim() !== '') {
            const q = state.searchQuery.trim().toLowerCase();
            filtered = filtered.filter(function (p) {
                return (
                    p.name.toLowerCase().indexOf(q) !== -1 ||
                    p.description.toLowerCase().indexOf(q) !== -1 ||
                    getCategoryName(p.category).toLowerCase().indexOf(q) !== -1
                );
            });
        }

        if (state.sortBy === 'price-asc') {
            filtered.sort(function (a, b) { return a.price - b.price; });
        } else if (state.sortBy === 'price-desc') {
            filtered.sort(function (a, b) { return b.price - a.price; });
        } else if (state.sortBy === 'name-asc') {
            filtered.sort(function (a, b) { return a.name.localeCompare(b.name, 'uz'); });
        }

        $('#currentCategoryTitle').text(getCategoryName(state.activeCategory));
        $('#productsCount').text(filtered.length + ' ta mahsulot');

        const $grid = $('#productsGrid');
        $grid.empty();

        if (filtered.length === 0) {
            $('#emptyProductsState').prop('hidden', false);
        } else {
            $('#emptyProductsState').prop('hidden', true);
            filtered.forEach(function (product) {
                $grid.append(buildProductCardHtml(product));
            });
        }
    }

    /* ----------------------------------------------------------------------
       8. SAVATCHA (CART) LOGIKASI
       ---------------------------------------------------------------------- */
    function addToCart(productId, qtyInBaseUnit) {
        const product = getProductById(productId);
        if (!product) return false;

        const cleanQty = normalizeQty(qtyInBaseUnit, product.unitType);
        const existing = state.cart.find(function (item) {
            return item.productId === product.id;
        });

        if (existing) {
            existing.qty = normalizeQty(existing.qty + cleanQty, product.unitType);
        } else {
            state.cart.push({
                productId: product.id,
                qty: cleanQty
            });
        }

        saveCartToStorage();
        renderCart();
        return true;
    }

    function updateCartItemQty(productId, delta) {
        const idx = state.cart.findIndex(function (item) {
            return item.productId === productId;
        });
        if (idx === -1) return;

        const product = getProductById(productId);
        if (!product) return;

        const nextQty = Math.round((state.cart[idx].qty + delta) * 1000) / 1000;
        if (nextQty <= 0) {
            state.cart.splice(idx, 1);
        } else {
            state.cart[idx].qty = normalizeQty(nextQty, product.unitType);
        }

        saveCartToStorage();
        renderCart();
    }

    function removeCartItem(productId) {
        state.cart = state.cart.filter(function (item) {
            return item.productId !== productId;
        });
        saveCartToStorage();
        renderCart();
    }

    function clearCart() {
        state.cart = [];
        saveCartToStorage();
        renderCart();
    }

    function getCartDetailedItems() {
        return state.cart
            .map(function (item) {
                const product = getProductById(item.productId);
                if (!product) return null;
                const totalPrice = calculateItemTotal(product, item.qty);
                return {
                    productId: product.id,
                    name: product.name,
                    image: product.image,
                    unitPrice: product.price,
                    unit: product.unit,
                    unitType: product.unitType,
                    qty: item.qty,
                    qtyFormatted: formatQuantityLabel(item.qty, product.unit),
                    totalPrice: totalPrice
                };
            })
            .filter(Boolean);
    }

    function getCartGrandTotal() {
        return getCartDetailedItems().reduce(function (sum, item) {
            return sum + item.totalPrice;
        }, 0);
    }

    function renderCart() {
        const items = getCartDetailedItems();
        const grandTotal = getCartGrandTotal();
        const count = items.length;

        $('#cartBadge').text(count);
        $('#cartHeaderCount').text('(' + count + ')');
        $('#cartTotalItems').text(count + ' xil mahsulot');
        $('#cartTotalPrice').text(formatPrice(grandTotal));

        const $container = $('#cartItemsContainer');
        $container.empty();

        if (count === 0) {
            $container.html(
                '<div class="cart-empty">' +
                    '<i class="fas fa-shopping-basket"></i>' +
                    '<h4>Savatchangiz bo‘sh</h4>' +
                    '<p>Katalogdan o‘zingizga kerakli mahsulotlarni tanlab, savatchaga qo‘shing.</p>' +
                '</div>'
            );
            $('#proceedCheckoutBtn').prop('disabled', true);
            $('#clearCartBtn').prop('disabled', true);
            return;
        }

        $('#proceedCheckoutBtn').prop('disabled', false);
        $('#clearCartBtn').prop('disabled', false);

        items.forEach(function (item) {
            const step = item.unitType === 'piece' ? 1 : 0.5;
            $container.append(
                '<div class="cart-item" data-cart-product-id="' + item.productId + '">' +
                    '<img src="' + item.image + '" alt="' + escapeHtml(item.name) + '" class="cart-item-img">' +
                    '<div class="cart-item-info">' +
                        '<div class="cart-item-top">' +
                            '<span class="cart-item-name">' + escapeHtml(item.name) + '</span>' +
                            '<button type="button" class="cart-item-remove js-cart-remove" title="O‘chirish" aria-label="O‘chirish">' +
                                '<i class="fas fa-trash-alt"></i>' +
                            '</button>' +
                        '</div>' +
                        '<div class="cart-item-unit-price">' + formatPrice(item.unitPrice) + ' / ' + item.unit + '</div>' +
                        '<div class="cart-item-bottom">' +
                            '<div class="cart-qty-controls">' +
                                '<button type="button" class="cart-qty-btn js-cart-dec" data-step="' + step + '" aria-label="Kamaytirish">−</button>' +
                                '<span class="cart-qty-val">' + escapeHtml(item.qtyFormatted) + '</span>' +
                                '<button type="button" class="cart-qty-btn js-cart-inc" data-step="' + step + '" aria-label="Oshirish">+</button>' +
                            '</div>' +
                            '<span class="cart-item-total">' + formatPrice(item.totalPrice) + '</span>' +
                        '</div>' +
                    '</div>' +
                '</div>'
            );
        });
    }

    function openCartDrawer() {
        $('#cartOverlay').addClass('open');
        $('#cartDrawer').addClass('open');
        $('body').addClass('no-scroll');
    }

    function closeCartDrawer() {
        $('#cartOverlay').removeClass('open');
        $('#cartDrawer').removeClass('open');
        if ($('#checkoutModal').prop('hidden')) {
            $('body').removeClass('no-scroll');
        }
    }

    /* ----------------------------------------------------------------------
       9. BUYURTMANI RASMIYLASHTIRISH (CHECKOUT MODAL) VA TELEGRAM AJAX
       ---------------------------------------------------------------------- */
    function openCheckoutModal() {
        const items = getCartDetailedItems();
        if (items.length === 0) {
            showToast('Savatchangiz bo‘sh! Avval mahsulot tanlang.', true);
            return;
        }

        closeCartDrawer();
        state.currentOrderToken = generateOrderToken();
        state.isSubmittingOrder = false;

        // Render checkout summary
        const $list = $('#checkoutItemsList');
        $list.empty();
        items.forEach(function (item, index) {
            $list.append(
                '<div class="checkout-item-row">' +
                    '<div class="checkout-item-left">' +
                        '<strong>' + (index + 1) + '. ' + escapeHtml(item.name) + '</strong> ' +
                        '<span>(' + escapeHtml(item.qtyFormatted) + ')</span>' +
                    '</div>' +
                    '<div class="checkout-item-price">' + formatPrice(item.totalPrice) + '</div>' +
                '</div>'
            );
        });
        $('#checkoutGrandTotal').text(formatPrice(getCartGrandTotal()));

        // Reset view & error state
        clearFormErrors();
        $('#checkoutErrorAlert').prop('hidden', true);
        $('#checkoutFormView').prop('hidden', false);
        $('#orderSuccessView').prop('hidden', true);
        setSubmitButtonLoading(false);

        $('#checkoutModal').prop('hidden', false);
        $('body').addClass('no-scroll');
        setTimeout(function () {
            $('#firstName').trigger('focus');
        }, 50);
    }

    function closeCheckoutModal() {
        if (state.isSubmittingOrder) return;
        $('#checkoutModal').prop('hidden', true);
        $('body').removeClass('no-scroll');
    }

    function clearFormErrors() {
        $('#checkoutForm .invalid').removeClass('invalid');
        $('#checkoutForm .field-error').text('');
    }

    function setFieldError(fieldId, message) {
        $('#' + fieldId).addClass('invalid');
        $('#' + fieldId + 'Error').text(message);
    }

    function normalizeUzPhone(rawPhone) {
        const digits = String(rawPhone || '').replace(/\D/g, '');
        if (digits.startsWith('998')) {
            return '+' + digits.slice(0, 12);
        }
        return '+998' + digits.slice(0, 9);
    }

    function isValidUzPhone(phone) {
        return /^\+998\d{9}$/.test(phone);
    }

    function setSubmitButtonLoading(isLoading) {
        const $btn = $('#confirmOrderBtn');
        if (isLoading) {
            $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...');
        } else {
            $btn.prop('disabled', false).html('<i class="fas fa-paper-plane"></i> Buyurtmani tasdiqlash');
        }
    }

    function handleCheckoutSubmit(e) {
        e.preventDefault();
        if (state.isSubmittingOrder) return;

        clearFormErrors();
        $('#checkoutErrorAlert').prop('hidden', true);

        const items = getCartDetailedItems();
        if (items.length === 0) {
            $('#checkoutErrorText').text('Savatchangiz bo‘sh. Iltimos, mahsulot qo‘shing.');
            $('#checkoutErrorAlert').prop('hidden', false);
            return;
        }

        const firstName = $('#firstName').val().trim();
        const lastName = $('#lastName').val().trim();
        const phoneNormalized = normalizeUzPhone($('#phone').val().trim());
        const address = $('#address').val().trim();
        const comment = $('#comment').val().trim();

        let hasError = false;

        if (firstName.length < 2) {
            setFieldError('firstName', 'Iltimos, ismingizni kiriting (kamida 2 ta harf).');
            hasError = true;
        }

        if (lastName.length < 2) {
            setFieldError('lastName', 'Iltimos, familiyangizni kiriting (kamida 2 ta harf).');
            hasError = true;
        }

        if (!isValidUzPhone(phoneNormalized)) {
            setFieldError('phone', 'Telefon raqami +998901234567 formatida bo‘lishi kerak.');
            hasError = true;
        } else {
            $('#phone').val(phoneNormalized);
        }

        if (address.length < 5) {
            setFieldError('address', 'Iltimos, yetkazib berish manzilini to‘liq kiriting.');
            hasError = true;
        }

        if (hasError) return;

        const payload = {
            orderToken: state.currentOrderToken,
            customer: {
                firstName: firstName,
                lastName: lastName,
                phone: phoneNormalized,
                address: address,
                comment: comment
            },
            items: items.map(function (item) {
                return {
                    id: item.productId,
                    name: item.name,
                    qty: item.qty,
                    unit: item.unit,
                    unitPrice: item.unitPrice,
                    totalPrice: item.totalPrice
                };
            }),
            totalAmount: getCartGrandTotal()
        };

        state.isSubmittingOrder = true;
        setSubmitButtonLoading(true);

        $.ajax({
            url: 'telegram.php',
            method: 'POST',
            contentType: 'application/json; charset=utf-8',
            dataType: 'json',
            timeout: 20000,
            data: JSON.stringify(payload),
            success: function (response) {
                state.isSubmittingOrder = false;
                setSubmitButtonLoading(false);

                if (response && response.success === true) {
                    const summaryTotal = formatPrice(payload.totalAmount);

                    // Muvaffaqiyatli yuborilgandan keyingina savatchani tozalash!
                    clearCart();
                    $('#checkoutForm')[0].reset();
                    $('#phone').val('+998');

                    $('#orderSuccessDetails').html(
                        '<div><strong>Xaridor:</strong> ' + escapeHtml(firstName + ' ' + lastName) + '</div>' +
                        '<div><strong>Telefon:</strong> ' + escapeHtml(phoneNormalized) + '</div>' +
                        '<div><strong>Manzil:</strong> ' + escapeHtml(address) + '</div>' +
                        '<div><strong>Umumiy summa:</strong> ' + escapeHtml(summaryTotal) + '</div>' +
                        (response.date ? '<div><strong>Sana va vaqt:</strong> ' + escapeHtml(response.date + ' ' + response.time) + '</div>' : '')
                    );

                    $('#checkoutFormView').prop('hidden', true);
                    $('#orderSuccessView').prop('hidden', false);
                    showToast('Buyurtmangiz muvaffaqiyatli yuborildi!');
                } else {
                    const errMsg = (response && response.error)
                        ? response.error
                        : 'Buyurtmani yuborishda kutilmagan xatolik yuz berdi. Qayta urinib ko‘ring.';
                    $('#checkoutErrorText').text(errMsg);
                    $('#checkoutErrorAlert').prop('hidden', false);
                    showToast(errMsg, true);
                }
            },
            error: function (xhr) {
                state.isSubmittingOrder = false;
                setSubmitButtonLoading(false);

                let errMsg = 'Server bilan bog‘lanishda xatolik yuz berdi. Internet aloqangizni tekshirib qayta urinib ko‘ring.';
                if (xhr && xhr.responseJSON && xhr.responseJSON.error) {
                    errMsg = xhr.responseJSON.error;
                }
                $('#checkoutErrorText').text(errMsg);
                $('#checkoutErrorAlert').prop('hidden', false);
                showToast(errMsg, true);
            }
        });
    }

    /* ----------------------------------------------------------------------
       10. HODISALARNI ULASH (EVENT LISTENERS)
       ---------------------------------------------------------------------- */
    function selectCategory(catId, shouldScroll) {
        state.activeCategory = catId;
        renderCategories();
        renderCatalog();
        if (shouldScroll) {
            const el = document.getElementById('products');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
    }

    function syncSearchInputs(val) {
        state.searchQuery = val;
        if ($('#navSearchInput').val() !== val) $('#navSearchInput').val(val);
        if ($('#mobileSearchInput').val() !== val) $('#mobileSearchInput').val(val);
        if ($('#catalogSearchInput').val() !== val) $('#catalogSearchInput').val(val);
        $('#clearSearchBtn').prop('hidden', val.trim() === '');
        renderCatalog();
    }

    // Category clicks (cards & pills)
    $(document).on('click', '.category-card, .category-pill', function () {
        const catId = $(this).attr('data-category');
        const fromCardsSection = $(this).hasClass('category-card');
        selectCategory(catId, fromCardsSection);
    });

    // Footer category links
    $(document).on('click', '[data-footer-cat]', function (e) {
        e.preventDefault();
        const catId = $(this).attr('data-footer-cat');
        selectCategory(catId, true);
    });

    // Promo banner CTA button
    $('#promoFilterBtn').on('click', function () {
        selectCategory('mevalar', true);
    });

    // Search inputs & forms
    $('#catalogSearchInput, #navSearchInput, #mobileSearchInput').on('input', function () {
        syncSearchInputs($(this).val());
    });

    $('#navSearchForm, #mobileSearchForm').on('submit', function (e) {
        e.preventDefault();
        const val = $(this).find('input').val();
        syncSearchInputs(val);
        const el = document.getElementById('products');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    });

    $('#clearSearchBtn').on('click', function () {
        syncSearchInputs('');
    });

    $('#resetFiltersBtn').on('click', function () {
        state.activeCategory = 'all';
        state.sortBy = 'default';
        $('#sortSelect').val('default');
        renderCategories();
        syncSearchInputs('');
    });

    // Sort select
    $('#sortSelect').on('change', function () {
        state.sortBy = $(this).val();
        renderCatalog();
    });

    // Unit toggle (kg <-> gramm) on product cards
    $(document).on('click', '.unit-toggle-btn', function () {
        const $btn = $(this);
        if ($btn.hasClass('active')) return;

        const $card = $btn.closest('.product-card');
        const newMode = $btn.attr('data-unit-mode');
        const prevMode = $card.attr('data-unit-mode');
        const $input = $card.find('.qty-custom-input');
        const currentVal = parseFloat($input.val()) || 1;

        $card.attr('data-unit-mode', newMode);
        $btn.siblings('.unit-toggle-btn').removeClass('active');
        $btn.addClass('active');

        const cfg = getPresetConfig('weight_gram', newMode);

        // Convert entered value smoothly
        let convertedVal = cfg.defaultValue;
        if (prevMode === 'kg' && newMode === 'gramm') {
            convertedVal = Math.max(50, Math.round(currentVal * 1000));
        } else if (prevMode === 'gramm' && newMode === 'kg') {
            convertedVal = Math.max(0.05, Math.round((currentVal / 1000) * 1000) / 1000);
        }

        // Update presets
        const $presetsWrap = $card.find('.qty-presets');
        $presetsWrap.empty();
        cfg.presets.forEach(function (preset) {
            $presetsWrap.append(
                '<button type="button" class="qty-preset-btn" data-preset-val="' + preset.value + '">' +
                    preset.label +
                '</button>'
            );
        });

        // Update input attributes & suffix
        $input.attr('min', cfg.min).attr('step', cfg.step).val(convertedVal);
        $card.find('.qty-unit-suffix').text(cfg.suffix);

        updateCardCalculation($card);
    });

    // Quantity preset button click
    $(document).on('click', '.qty-preset-btn', function () {
        const $btn = $(this);
        const $card = $btn.closest('.product-card');
        const val = $btn.attr('data-preset-val');
        $card.find('.qty-custom-input').val(val);
        updateCardCalculation($card);
    });

    // Manual quantity input typing
    $(document).on('input', '.qty-custom-input', function () {
        const $card = $(this).closest('.product-card');
        updateCardCalculation($card);
    });

    // Validate on blur so input never remains empty/zero
    $(document).on('blur', '.qty-custom-input', function () {
        const $input = $(this);
        const $card = $input.closest('.product-card');
        const unitType = $card.attr('data-unit-type');
        const unitMode = $card.attr('data-unit-mode');
        const val = parseFloat($input.val());

        if (isNaN(val) || val <= 0) {
            if (unitType === 'weight_gram' && unitMode === 'gramm') {
                $input.val(500);
            } else {
                $input.val(1);
            }
        } else if (unitType === 'piece') {
            $input.val(Math.max(1, Math.round(val)));
        }
        updateCardCalculation($card);
    });

    // Add to Cart button
    $(document).on('click', '.js-add-to-cart', function () {
        const $card = $(this).closest('.product-card');
        const productId = Number($card.attr('data-product-id'));
        const product = getProductById(productId);
        const baseQty = getCardSelectedBaseQty($card);

        if (!product || baseQty <= 0) {
            showToast('Iltimos, to‘g‘ri miqdor kiriting.', true);
            return;
        }

        addToCart(productId, baseQty);
        showToast(product.name + ' (' + formatQuantityLabel(baseQty, product.unit) + ') savatchaga qo‘shildi!');
    });

    // Buy Now button (Sotib olish)
    $(document).on('click', '.js-buy-now', function () {
        const $card = $(this).closest('.product-card');
        const productId = Number($card.attr('data-product-id'));
        const product = getProductById(productId);
        const baseQty = getCardSelectedBaseQty($card);

        if (!product || baseQty <= 0) {
            showToast('Iltimos, to‘g‘ri miqdor kiriting.', true);
            return;
        }

        addToCart(productId, baseQty);
        openCheckoutModal();
    });

    // Cart Drawer Controls
    $('#openCartBtn').on('click', openCartDrawer);
    $('#closeCartBtn, #cartOverlay').on('click', closeCartDrawer);

    $(document).on('click', '.js-cart-inc', function () {
        const productId = Number($(this).closest('.cart-item').attr('data-cart-product-id'));
        const step = parseFloat($(this).attr('data-step')) || 1;
        updateCartItemQty(productId, step);
    });

    $(document).on('click', '.js-cart-dec', function () {
        const productId = Number($(this).closest('.cart-item').attr('data-cart-product-id'));
        const step = parseFloat($(this).attr('data-step')) || 1;
        updateCartItemQty(productId, -step);
    });

    $(document).on('click', '.js-cart-remove', function () {
        const productId = Number($(this).closest('.cart-item').attr('data-cart-product-id'));
        removeCartItem(productId);
    });

    $('#clearCartBtn').on('click', function () {
        if (state.cart.length === 0) return;
        clearCart();
        showToast('Savatcha tozalandi.');
    });

    $('#proceedCheckoutBtn').on('click', openCheckoutModal);

    // Checkout Modal Controls
    $('#closeCheckoutModalBtn, #cancelCheckoutBtn, #closeSuccessBtn').on('click', closeCheckoutModal);
    $('#checkoutModal').on('click', function (e) {
        if (e.target === this) {
            closeCheckoutModal();
        }
    });

    // Keep +998 prefix convenient in phone input
    $('#phone').on('focus', function () {
        if ($(this).val().trim() === '') {
            $(this).val('+998');
        }
    });

    $('#phone').on('input', function () {
        let val = $(this).val();
        // Allow only digits and leading +
        val = val.replace(/[^\d+]/g, '');
        if (!val.startsWith('+998')) {
            const digitsOnly = val.replace(/\D/g, '');
            const stripped = digitsOnly.startsWith('998') ? digitsOnly.slice(3) : digitsOnly;
            val = '+998' + stripped.slice(0, 9);
        } else {
            val = '+998' + val.slice(4).replace(/\D/g, '').slice(0, 9);
        }
        $(this).val(val);
    });

    $('#checkoutForm').on('submit', handleCheckoutSubmit);

    // Mobile Navigation Drawer
    function openMobileNav() {
        $('#mobileNavOverlay').addClass('open');
        $('#mobileNav').addClass('open');
        $('#hamburgerBtn').attr('aria-expanded', 'true');
        $('body').addClass('no-scroll');
    }

    function closeMobileNav() {
        $('#mobileNavOverlay').removeClass('open');
        $('#mobileNav').removeClass('open');
        $('#hamburgerBtn').attr('aria-expanded', 'false');
        $('body').removeClass('no-scroll');
    }

    $('#hamburgerBtn').on('click', openMobileNav);
    $('#closeMobileNavBtn, #mobileNavOverlay, .mobile-nav-link').on('click', closeMobileNav);

    // Active nav link highlight on click
    $('.nav-link').on('click', function () {
        $('.nav-link').removeClass('active');
        $(this).addClass('active');
    });

    // Close modals/drawers on Escape key
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            closeMobileNav();
            closeCartDrawer();
            closeCheckoutModal();
        }
    });

    /* ----------------------------------------------------------------------
       11. BOSHLANG‘ICH YUKLASH (INIT)
       ---------------------------------------------------------------------- */
    renderCategories();
    renderBestsellers();
    renderCatalog();
    renderCart();
});
