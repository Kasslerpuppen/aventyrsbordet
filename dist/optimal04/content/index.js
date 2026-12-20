import {established} from './established.js';
import {order} from './order.js';
import {past} from './past.js';
import {journey} from './journey.js';
import {alliance} from './alliance.js';
import {discovery} from './discovery.js';
import {createCatalog} from '../catalog.js';
import {underSnonBase} from './revision2/under-snon.js';
export const catalog=createCatalog([...established,...order,...past,...journey,...alliance,...discovery,underSnonBase]);
