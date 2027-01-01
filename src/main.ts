import {createApp} from './app';
createApp().then(({app})=>app.listen(process.env.PORT||3000));
