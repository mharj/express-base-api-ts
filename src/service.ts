import type {Server} from 'http';
import express from 'express';
import {Env} from './env.ts';
import {logger} from './logger.ts';
import {setupExpress} from './middleware.ts';

const app = express();

let server: undefined | Server;
export function startExpress(port: string | number): Promise<express.Express> {
	setupExpress(app);
	return new Promise((resolve, reject) => {
		/* istanbul ignore if */
		if (!app) {
			reject(new Error('no express instance found'));
		} else {
			server = app.listen(port, () => {
				resolve(app);
			});
		}
	});
}

export function stopExpress(): Promise<void> {
	return new Promise((resolve, reject) => {
		if (server) {
			server.close((error) => {
				/* istanbul ignore if */
				if (error) {
					reject(error);
				} else {
					server = undefined;
					resolve();
				}
			});
		} else {
			resolve();
		}
	});
}

/* istanbul ignore next */
export async function startAll(): Promise<void> {
	const httpPort = await Env.get('PORT');
	await startExpress(httpPort);
	logger.info(`backend listening on port ${httpPort} [${process.env.NODE_ENV}]`);
	// start mongo etc here if mongo is not required to be up before express
}

/* istanbul ignore next */
// tslint:disable: no-floating-promises
if (process.env.NODE_ENV !== 'test') {
	await startAll();
}
