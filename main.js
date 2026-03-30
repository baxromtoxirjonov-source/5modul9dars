function toggleMode() {
            // Body-ga 'dark' klassini qo'shamiz yoki olib tashlaymiz
            const body = document.body;
            body.classList.toggle('dark');

            // Tugma matnini va stilini o'zgartirish
            const btn = document.getElementById('modeBtn');
            
            if (body.classList.contains('dark')) {
                btn.textContent = 'Kun rejimi ☀️';
                btn.classList.remove('bg-blue-600');
                btn.classList.add('bg-yellow-500', 'text-black');
            } else {
                btn.textContent = 'Tun rejimi 🌙';
                btn.classList.remove('bg-yellow-500', 'text-black');
                btn.classList.add('bg-blue-600');
            }
        }