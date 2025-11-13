    tailwind.config = {
        content: ["./src/**/*.{html,js}"], 
        darkMode: 'class',
        theme: {
            extend: {
                colors: {
                    dark: {
                        900: '#111827',
                        800: '#1F2937',
                        700: '#374151',
                        600: '#4B5563',
                    },
                    social: {
                        facebook: '#1877F2',
                        twitter: '#1DA1F2',
                        youtube: '#FF0000',
                        instagram: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                    }
                }
            }
        }
    }