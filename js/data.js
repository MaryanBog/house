const database = {
    minimal: {
        walls: [
            { name: 'Обои Marburg Nuvia 36747', img: 'assets/wallpapers/image5.webp' },
            { name: 'Обои Marburg Nuvia 36735 (Фон)', img: 'assets/wallpapers/image8.webp' },
            { name: 'Обои Палитра Рогожка VV72301-21', img: 'assets/wallpapers/image20.webp' }
        ],
        floors: [
            { 
                name: 'Joss Beaumont OPUS «Бовуар»', 
                img: 'assets/laminate/image17.webp',
                features: ['Класс 34', 'Толщина 10 мм', 'Дуб', 'Палубная']
            },
            { 
                name: 'Ламинат Bonkeel Prime 252', 
                img: 'assets/laminate/image16.webp',
                features: ['Класс 33', 'Толщина 12 мм', 'Палубная']
            }
        ]
    },
    cozy: {
        walls: [
            { name: 'Обои Erismann Bianka (Зеленые)', img: 'assets/wallpapers/image1.webp' },
            { name: 'Обои Erismann Bianka (Бежевые)', img: 'assets/wallpapers/image3.webp' },
            { name: 'Обои Marburg Nuvia 36792', img: 'assets/wallpapers/image7.webp' }
        ],
        floors: [
            { 
                name: 'Norland elegant LF301-12', 
                img: 'assets/laminate/image6.webp',
                features: ['Класс 33', 'Толщина 8 мм', 'Палубная']
            },
            { 
                name: 'Norland elegant LF301-07', 
                img: 'assets/laminate/image4.webp',
                features: ['Класс 33', 'Толщина 8 мм', 'Палубная']
            }
        ]
    },
    loft: {
        walls: [
            { name: 'Обои Sylva 36899-001 (Синие)', img: 'assets/wallpapers/image18.webp' },
            { name: 'Обои Sylva 36806', img: 'assets/wallpapers/image13.webp' },
            { name: 'Обои Sylva (Темные листья)', img: 'assets/wallpapers/image16.webp' }
        ],
        floors: [
            { 
                name: 'Norland elegant LF301-22', 
                img: 'assets/laminate/image9.webp',
                features: ['Класс 33', 'Толщина 8 мм', 'Палубная']
            },
            { 
                name: 'Bonkeel Prime 459', 
                img: 'assets/laminate/image14.webp',
                features: ['Класс 33', 'Толщина 12 мм', 'Палубная']
            }
        ]
    },
    eco: {
        walls: [
            { name: 'Обои Палитра Рогожка VV72301-41', img: 'assets/wallpapers/image21.webp' },
            { name: 'Обои Marburg Nuvia 36706', img: 'assets/wallpapers/image9.webp' },
            { name: 'Обои Sylva 59601 (Ёлочка)', img: 'assets/wallpapers/image15.webp' }
        ],
        floors: [
            { 
                name: 'Norland elegant LF301-03', 
                img: 'assets/laminate/image3.webp',
                features: ['Класс 33', 'Толщина 8 мм', 'Палубная']
            },
            { 
                name: 'Veritas «Потье»', 
                img: 'assets/laminate/image21.webp',
                features: ['Класс 34', 'Толщина 10 мм', 'Дуб', 'Ёлочка']
            }
        ]
    }
};

const expertAdvice = {
    living_minimal: 'Светлые обои визуально расширяют гостиную, а светлый ламинат отражает свет. Идеально для создания ощущения простора и воздуха.',
    living_cozy: 'Теплые цветочные мотивы и медовый пол создают атмосферу уюта. Отличное решение для семейных вечеров.',
    living_loft: 'Графичные обои и темный пол с выраженной текстурой подчеркивают современный статус гостиной.',
    living_eco: 'Природные фактуры стен и пола создают гармоничный баланс. Отличный выбор для тех, кто ценит натуральность.',
    
    bedroom_minimal: 'Спокойные тона и отсутствие ярких акцентов способствуют расслаблению и здоровому сну.',
    bedroom_cozy: 'Мягкие цветочные узоры и теплый ламинат делают спальню по-настоящему уютной. Проверьте оттенки при вечернем свете.',
    bedroom_loft: 'Темные акцентные стены создают эффект «кокона», а темный пол добавляет глубины и роскоши.',
    bedroom_eco: 'Натуральная текстура «рогожки» и дуб с выраженным рисунком создают атмосферу загородного дома.',
    
    hallway_minimal: 'Светлые обои визуально увеличивают прихожую. Ламинат 33 класса отлично выдержит высокую проходимость.',
    hallway_cozy: 'Уютный цветочный орнамент скроет мелкие загрязнения. Выбирайте ламинат с фаской для лучшей износостойкости.',
    hallway_loft: 'Темные стены в прихожей смотрятся очень стильно. Для защиты от влаги выбирайте ламинат 34 класса.',
    hallway_eco: 'Природные орнаменты в прихожей создают хорошее настроение с порога. Обратите внимание на фактуру рогожки.',
    
    kitchen_minimal: 'Светлый минимализм на кухне всегда в моде. Моющиеся обои и влагостойкий ламинат — идеальный тандем.',
    kitchen_cozy: 'Теплые оттенки на кухне повышают аппетит. Убедитесь, что обои можно мыть, а ламинат защищен от влаги.',
    kitchen_loft: 'Для графичного лофта на кухне отлично подойдут темные обои с водоотталкивающими свойствами.',
    kitchen_eco: 'Эко-стиль на кухне — это свежесть и натуральность. Ламинат 33-34 класса выдержит любые нагрузки.'
};