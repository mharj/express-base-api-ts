import {Router} from 'express';
import {getRouter as getHelloWorldRouter} from './helloWorld.ts';
import {getRouter as getStatusRouter} from './status.ts';

let router: Router | undefined;
export function getRouter() {
	if (!router) {
		router = Router();
		router.use('/hello', getHelloWorldRouter());
		router.use('/status', getStatusRouter());
	}
	return router;
}
