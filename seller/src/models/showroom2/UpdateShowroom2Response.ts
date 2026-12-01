import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2ResponseData,
  UpdateShowroom2ResponseDataFromJSON,
  UpdateShowroom2ResponseDataFromJSONTyped,
  UpdateShowroom2ResponseDataToJSON,
} from './UpdateShowroom2ResponseData.ts';
import {
  UpdateShowroom2ResponseResults,
  UpdateShowroom2ResponseResultsFromJSON,
  UpdateShowroom2ResponseResultsFromJSONTyped,
  UpdateShowroom2ResponseResultsToJSON,
} from './UpdateShowroom2ResponseResults.ts';

export interface UpdateShowroom2Response {
  data: UpdateShowroom2ResponseData;
  results: Array<UpdateShowroom2ResponseResults>;
  changed: boolean;
}

export function UpdateShowroom2ResponseFromJSON(json: any): UpdateShowroom2Response {
  return UpdateShowroom2ResponseFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2Response {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateShowroom2ResponseDataFromJSON(json['data']),
    'results': ((json['results'] as Array<any>).map(UpdateShowroom2ResponseResultsFromJSON)),
    'changed': json['changed'],
  };
}

export function UpdateShowroom2ResponseToJSON(value?: UpdateShowroom2Response | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateShowroom2ResponseDataToJSON(value.data),
    'results': ((value.results as Array<any>).map(UpdateShowroom2ResponseResultsToJSON)),
    'changed': value.changed,
  };
}

