const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const AutoUpload = require('./src/plugins/autoUpload')
module.exports = {
    entry: './src/main.js',
    output: {
        path: path.resolve(__dirname, './dist'),
        filename: 'bundle.js'
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /[\/node_modules\/]/,
                use: 'babel-loader'
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin(),
        new AutoUpload({
            host: '172.x.x.x',
            username: 'root',
            password: 'root',
            remoteFilePath: ''
        })
    ]
}