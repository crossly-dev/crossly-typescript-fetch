import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupResponseDataMembers,
  CreateVariationGroupResponseDataMembersFromJSON,
  CreateVariationGroupResponseDataMembersFromJSONTyped,
  CreateVariationGroupResponseDataMembersToJSON,
} from './CreateVariationGroupResponseDataMembers.ts';
import {
  CreateVariationGroupResponseDataRollup,
  CreateVariationGroupResponseDataRollupFromJSON,
  CreateVariationGroupResponseDataRollupFromJSONTyped,
  CreateVariationGroupResponseDataRollupToJSON,
} from './CreateVariationGroupResponseDataRollup.ts';

export interface CreateVariationGroupResponseData {
  id: string;
  members: Array<CreateVariationGroupResponseDataMembers>;
  rollup: CreateVariationGroupResponseDataRollup;
}

export function CreateVariationGroupResponseDataFromJSON(json: any): CreateVariationGroupResponseData {
  return CreateVariationGroupResponseDataFromJSONTyped(json, false);
}

export function CreateVariationGroupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'members': ((json['members'] as Array<any>).map(CreateVariationGroupResponseDataMembersFromJSON)),
    'rollup': CreateVariationGroupResponseDataRollupFromJSON(json['rollup']),
  };
}

export function CreateVariationGroupResponseDataToJSON(value?: CreateVariationGroupResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'members': ((value.members as Array<any>).map(CreateVariationGroupResponseDataMembersToJSON)),
    'rollup': CreateVariationGroupResponseDataRollupToJSON(value.rollup),
  };
}

