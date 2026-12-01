import { exists, mapValues } from '../../runtime.ts';
import {
  ListHomeMineBuildersItem,
  ListHomeMineBuildersItemFromJSON,
  ListHomeMineBuildersItemFromJSONTyped,
  ListHomeMineBuildersItemToJSON,
} from '../home/ListHomeMineBuildersItem.ts';

export interface UpdateWorldHomeBuilderResponseData {
  builders: Array<ListHomeMineBuildersItem>;
}

export function UpdateWorldHomeBuilderResponseDataFromJSON(json: any): UpdateWorldHomeBuilderResponseData {
  return UpdateWorldHomeBuilderResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldHomeBuilderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeBuilderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'builders': ((json['builders'] as Array<any>).map(ListHomeMineBuildersItemFromJSON)),
  };
}

export function UpdateWorldHomeBuilderResponseDataToJSON(value?: UpdateWorldHomeBuilderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'builders': ((value.builders as Array<any>).map(ListHomeMineBuildersItemToJSON)),
  };
}

