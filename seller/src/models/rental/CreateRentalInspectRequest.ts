import { exists, mapValues } from '../../runtime.ts';
import {
  ItemOk,
  ItemOkFromJSON,
  ItemOkFromJSONTyped,
  ItemOkToJSON,
} from '../common/ItemOk.ts';

export interface CreateRentalInspectRequest {
  checklist?: Array<ItemOk>;
  photos?: Array<string>;
  release?: boolean;
}

export function CreateRentalInspectRequestFromJSON(json: any): CreateRentalInspectRequest {
  return CreateRentalInspectRequestFromJSONTyped(json, false);
}

export function CreateRentalInspectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalInspectRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'checklist': !exists(json, 'checklist') ? undefined : ((json['checklist'] as Array<any>).map(ItemOkFromJSON)),
    'photos': !exists(json, 'photos') ? undefined : json['photos'],
    'release': !exists(json, 'release') ? undefined : json['release'],
  };
}

export function CreateRentalInspectRequestToJSON(value?: CreateRentalInspectRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'checklist': value.checklist === undefined ? undefined : ((value.checklist as Array<any>).map(ItemOkToJSON)),
    'photos': value.photos,
    'release': value.release,
  };
}

