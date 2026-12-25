const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel applications. By default, we are compiling the CSS
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.js('resources/js/app.js', 'public/js').postCss('resources/css/app.css', 'public/css', [
    require('postcss-import'),
    require('tailwindcss'),
    require('autoprefixer'),
]);

/*
 | Laravel Mix 6 configures webpack-dev-server 4, which has unpatched security
 | advisories. package.json overrides it to version 5, so translate the options
 | that version 5 renamed. Only `npm run hot` uses these.
 */
mix.override((config) => {
    if (!config.devServer) {
        return;
    }

    const { https, onBeforeSetupMiddleware, ...devServer } = config.devServer;

    if (https) {
        devServer.server = https === true ? 'https' : { type: 'https', options: https };
    }

    if (onBeforeSetupMiddleware) {
        devServer.setupMiddlewares = (middlewares, server) => {
            onBeforeSetupMiddleware(server);

            return middlewares;
        };
    }

    config.devServer = devServer;
});
