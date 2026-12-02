import {defineConfig} from 'vite';
export default defineConfig({base:'/',server:{host:'127.0.0.1',port:5176,proxy:{'/api':{target:'http://127.0.0.1:8788',changeOrigin:false}}},build:{target:'safari14'}});
