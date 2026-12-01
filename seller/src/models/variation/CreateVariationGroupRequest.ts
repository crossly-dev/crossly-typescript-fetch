import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVariationGroupGenerateMatrixRequestAxes,
  CreateVariationGroupGenerateMatrixRequestAxesFromJSON,
  CreateVariationGroupGenerateMatrixRequestAxesFromJSONTyped,
  CreateVariationGroupGenerateMatrixRequestAxesToJSON,
} from './CreateVariationGroupGenerateMatrixRequestAxes.ts';
import {
  CreateVariationGroupRequestMembers,
  CreateVariationGroupRequestMembersFromJSON,
  CreateVariationGroupRequestMembersFromJSONTyped,
  CreateVariationGroupRequestMembersToJSON,
} from './CreateVariationGroupRequestMembers.ts';
import {
  CreateVariationGroupRequestRule,
  CreateVariationGroupRequestRuleFromJSON,
  CreateVariationGroupRequestRuleFromJSONTyped,
  CreateVariationGroupRequestRuleToJSON,
} from './CreateVariationGroupRequestRule.ts';

export interface CreateVariationGroupRequest {
  members: Array<CreateVariationGroupRequestMembers>;
  kind?: CreateVariationGroupRequestKindEnum;
  title?: string;
  axisName?: string;
  /**
   * Up to three axes (Size × Color) instead of axisName; each member then sends `options` ({ Size: 'M', Color: 'Black' }).
   */
  axes?: Array<CreateVariationGroupGenerateMatrixRequestAxes>;
  rule?: CreateVariationGroupRequestRule;
}

export enum CreateVariationGroupRequestKindEnum {
  Variation = 'variation',
  Group = 'group'
}

export function CreateVariationGroupRequestFromJSON(json: any): CreateVariationGroupRequest {
  return CreateVariationGroupRequestFromJSONTyped(json, false);
}

export function CreateVariationGroupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'members': ((json['members'] as Array<any>).map(CreateVariationGroupRequestMembersFromJSON)),
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'axisName': !exists(json, 'axisName') ? undefined : json['axisName'],
    'axes': !exists(json, 'axes') ? undefined : ((json['axes'] as Array<any>).map(CreateVariationGroupGenerateMatrixRequestAxesFromJSON)),
    'rule': !exists(json, 'rule') ? undefined : CreateVariationGroupRequestRuleFromJSON(json['rule']),
  };
}

export function CreateVariationGroupRequestToJSON(value?: CreateVariationGroupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'members': ((value.members as Array<any>).map(CreateVariationGroupRequestMembersToJSON)),
    'kind': value.kind,
    'title': value.title,
    'axisName': value.axisName,
    'axes': value.axes === undefined ? undefined : ((value.axes as Array<any>).map(CreateVariationGroupGenerateMatrixRequestAxesToJSON)),
    'rule': CreateVariationGroupRequestRuleToJSON(value.rule),
  };
}

