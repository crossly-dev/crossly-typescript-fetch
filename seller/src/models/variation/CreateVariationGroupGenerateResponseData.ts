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

export interface CreateVariationGroupGenerateResponseData {
  id: string;
  optionListingIds: Array<string>;
  members: Array<CreateVariationGroupResponseDataMembers>;
  rollup: CreateVariationGroupResponseDataRollup;
}

export function CreateVariationGroupGenerateResponseDataFromJSON(json: any): CreateVariationGroupGenerateResponseData {
  return CreateVariationGroupGenerateResponseDataFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'optionListingIds': json['optionListingIds'],
    'members': ((json['members'] as Array<any>).map(CreateVariationGroupResponseDataMembersFromJSON)),
    'rollup': CreateVariationGroupResponseDataRollupFromJSON(json['rollup']),
  };
}

export function CreateVariationGroupGenerateResponseDataToJSON(value?: CreateVariationGroupGenerateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'optionListingIds': value.optionListingIds,
    'members': ((value.members as Array<any>).map(CreateVariationGroupResponseDataMembersToJSON)),
    'rollup': CreateVariationGroupResponseDataRollupToJSON(value.rollup),
  };
}

