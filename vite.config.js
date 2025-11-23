import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    base: "./",
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                login: resolve(__dirname, "login.html"),
                signup:resolve(__dirname,"signup.html"),
                events:resolve(__dirname,"events.html"),
                pay_events:resolve(__dirname,"pay-event.html"),
                profile:resolve(__dirname,"profile.html")
            }
        }
    }
})