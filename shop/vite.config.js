import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
	plugins: [vue()],
	build: {
		minify: false,
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('xlsx-js-style')) {
						return 'xlsx'
					}
				},
			},
		},
	},
})
