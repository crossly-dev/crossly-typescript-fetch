import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderReceiveRequestLines,
  CreateRestockOrderReceiveRequestLinesFromJSON,
  CreateRestockOrderReceiveRequestLinesFromJSONTyped,
  CreateRestockOrderReceiveRequestLinesToJSON,
} from './CreateRestockOrderReceiveRequestLines.ts';

export interface CreateRestockOrderReceiveRequest {
  lines: Array<CreateRestockOrderReceiveRequestLines>;
  note?: string | null;
  /**
   * Push the new quantities to the marketplaces. Default true.
   */
  syncMarketplaces?: boolean;
}

export function CreateRestockOrderReceiveRequestFromJSON(json: any): CreateRestockOrderReceiveRequest {
  return CreateRestockOrderReceiveRequestFromJSONTyped(json, false);
}

export function CreateRestockOrderReceiveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(CreateRestockOrderReceiveRequestLinesFromJSON)),
    'note': !exists(json, 'note') ? undefined : json['note'],
    'syncMarketplaces': !exists(json, 'syncMarketplaces') ? undefined : json['syncMarketplaces'],
  };
}

export function CreateRestockOrderReceiveRequestToJSON(value?: CreateRestockOrderReceiveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(CreateRestockOrderReceiveRequestLinesToJSON)),
    'note': value.note,
    'syncMarketplaces': value.syncMarketplaces,
  };
}

