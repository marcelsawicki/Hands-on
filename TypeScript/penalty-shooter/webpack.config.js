const path = require('path');

const ROOT = path.resolve( __dirname, 'src' );
const DEST = path.resolve( __dirname, 'dist' );

module.exports = {

    entry: path.join(ROOT, '/main.ts'),
    output: {
        filename: 'main.js',
        path: DEST,
        publicPath: '/dist/'
        //path: __dirname
    },
    devServer: {
        static: {
            directory: __dirname
        }
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                loader: 'ts-loader',
                exclude: /node_modules/,
            },
        ]
    },
    resolve: {
        extensions: [".tsx", ".ts", ".js"]
    },
};