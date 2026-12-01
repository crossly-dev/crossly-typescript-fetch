import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2RequestOpsItem,
  UpdateShowroom2RequestOpsItemFromJSON,
  UpdateShowroom2RequestOpsItemFromJSONTyped,
  UpdateShowroom2RequestOpsItemToJSON,
} from './UpdateShowroom2RequestOpsItem.ts';

export interface UpdateShowroom2Request {
  ops: Array<UpdateShowroom2RequestOpsItem>;
  expectedVersion?: string;
}

export function UpdateShowroom2RequestFromJSON(json: any): UpdateShowroom2Request {
  return UpdateShowroom2RequestFromJSONTyped(json, false);
}

export function UpdateShowroom2RequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2Request {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ops': ((json['ops'] as Array<any>).map(UpdateShowroom2RequestOpsItemFromJSON)),
    'expectedVersion': !exists(json, 'expectedVersion') ? undefined : json['expectedVersion'],
  };
}

export function UpdateShowroom2RequestToJSON(value?: UpdateShowroom2Request | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ops': ((value.ops as Array<any>).map(UpdateShowroom2RequestOpsItemToJSON)),
    'expectedVersion': value.expectedVersion,
  };
}

