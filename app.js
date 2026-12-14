const express = require('express');
const indexRouter = require('./routes/indexRoute');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', `${__dirname}/views`);

app.use('/', indexRouter);


app.listen(3000, () => {
  console.log('Server running on port 3000');
});