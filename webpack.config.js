const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  // Режим сборки (production или development)
  mode: 'production',

  // Точка входа
  entry: './src/index.js',

  // Выходной файл
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true, // очищает dist перед каждой сборкой
  },

  // Правила обработки файлов
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [
          MiniCssExtractPlugin.loader, // вместо style-loader – выносит CSS в отдельный файл
          'css-loader',               // читает CSS-файлы
        ],
      },        
      {
        test: /\.js$/,
        type: 'javascript/auto',
      },
    ],
  },

  // Плагины
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',   // используем наш шаблон
      filename: 'index.html',         // имя выходного файла
    }),
    new MiniCssExtractPlugin({
      filename: 'bundle.css',         // имя выходного CSS-файла
    }),
  ],

  // Для отладки (source maps)
  devtool: 'source-map',
};