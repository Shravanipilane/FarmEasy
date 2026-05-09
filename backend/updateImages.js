const db = require('./config/db');

async function updateImages() {
    try {
        const updates = [
            { id: 1, url: 'https://5.imimg.com/data5/SELLER/Default/2023/10/349799306/TM/HX/WE/160757351/urea-n46-500x500.jpg' },
            { id: 2, url: 'https://agricompost.qa/wp-content/uploads/2020/10/1000-x-10000.jpg' },
            { id: 3, url: 'https://5.imimg.com/data5/SELLER/Default/2024/12/477157211/YB/NK/PD/235208436/dhartiputra-premium-organic-vermicompost-fertilizer-1000x1000.png' },
            { id: 4, url: 'https://5.imimg.com/data5/SELLER/Default/2023/5/308161215/OY/TJ/SQ/29408605/brown-neem-cake-fertilizer-1000x1000.jpg' },
            { id: 5, url: 'http://5.imimg.com/data5/SELLER/Default/2022/1/HD/ON/MT/145400703/urea-n46-500x500.jpg' },
            { id: 6, url: 'https://5.imimg.com/data5/SELLER/Default/2023/4/302486806/QV/LZ/IL/160976449/dap-fertilizer-500x500.jpg' },
            { id: 7, url: 'https://tse1.mm.bing.net/th/id/OIP.Ew5g2K4O3ZuN4NnYf9YLxQHaHa?pid=Api&P=0&h=180' },
            { id: 8, url: 'https://tse2.mm.bing.net/th/id/OIP.saSpAZoIdt9WTw3S_Plh8AHaHa?pid=Api&P=0&h=180' },
            { id: 9, url: 'https://tse3.mm.bing.net/th/id/OIP.8TXXymVOCKktQqht78jvmwHaFj?pid=Api&P=0&h=180' },
            { id: 10, url: 'https://irrigation-tape.com/wp-content/uploads/2023/05/2-Strip-Type-Drip-Irrigation-Tape-1-980x784.jpg' },
            { id: 11, url: 'https://tse4.mm.bing.net/th/id/OIP.7Xj0XKFxJAwTfQwXajVwPwHaHa?pid=Api&P=0&h=180' },
            { id: 12, url: 'https://tse1.mm.bing.net/th/id/OIP.emy59hyiiiLNx4eofIy1kAHaHQ?pid=Api&P=0&h=180' },
            { id: 13, url: 'https://tse4.mm.bing.net/th/id/OIP.pq5LkOCHh0V2FDqLmO0qKAHaHa?pid=Api&P=0&h=180' },
            { id: 14, url: 'https://static.toiimg.com/photo/97007626.cms' },
            { id: 15, url: 'https://5.imimg.com/data5/SELLER/Default/2023/4/302123277/IX/OA/DO/159886536/organic-toor-dal-1000x1000.jpg' },
            { id: 16, url: 'https://5.imimg.com/data5/SELLER/Default/2024/1/377064520/RG/HL/YA/189538094/chlorophos-20-chlorpyriphos-pesticide-1000x1000.jpg' },
            { id: 17, url: 'http://siplagro.com/wp-content/uploads/2022/10/Manzeb-scaled.jpg' },
            { id: 18, url: 'https://protguide.com/wp-content/uploads/2024/04/pruning-shears.webp' },
            { id: 19, url: 'https://tiimg.tistatic.com/fp/1/008/201/100-x-30-x-20-cm-lightweight-wooden-handle-metal-spade-garden-hoe-675.jpg' },
            { id: 20, url: 'http://www.rawtools.co.za/cdn/shop/products/EURKNAP16L_6bb5ad59-a7bc-4e41-aa52-70cd31704252_1200x1200.jpg?v=1632213969' },
            { id: 21, url: 'https://tse4.mm.bing.net/th/id/OIP.MfOXLxKUzi0P9RDhauHsfwHaEU?pid=Api&P=0&h=180' },
            { id: 22, url: 'https://5.imimg.com/data5/SELLER/Default/2021/1/WV/DH/OA/121897371/crompton-submersible-pump.jpg' },
        ];

        for (const p of updates) {
            await db.query('UPDATE product SET product_image = ? WHERE id = ?', [p.url, p.id]);
            console.log(`✅ Updated product ID ${p.id}`);
        }

        console.log('\n🎉 All 22 products updated with your images!');
        process.exit();
    } catch (e) {
        console.log('Error:', e.message);
        process.exit();
    }
}

updateImages();