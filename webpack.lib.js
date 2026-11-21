const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: './src/inkblot.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'inkblot.min.js',
    library: 'InkBlot',
    libraryTarget: 'umd',
    libraryExport: 'default',
    globalObject: 'this',
    clean: false, // Don't clean, we might have demo files
  },
  externals: {
    // Make inkjs an external dependency (users must include it)
    'inkjs': {
      commonjs: 'inkjs',
      commonjs2: 'inkjs',
      amd: 'inkjs',
      root: 'inkjs'
    }
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
        ],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/inline', // Embed images as base64 in the bundle
      },
      {
        test: /\.ink$/i,
        type: 'asset/source',
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'inkblot.min.css',
    }),
  ],
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: false, // Keep console for debugging
          },
          output: {
            comments: false,
          },
        },
        extractComments: false,
      }),
      new CssMinimizerPlugin(),
    ],
  },
  devtool: 'source-map',
};
