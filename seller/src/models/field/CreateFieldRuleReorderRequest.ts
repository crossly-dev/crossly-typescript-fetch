import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRuleReorderRequestOrder,
  CreateFieldRuleReorderRequestOrderFromJSON,
  CreateFieldRuleReorderRequestOrderFromJSONTyped,
  CreateFieldRuleReorderRequestOrderToJSON,
} from './CreateFieldRuleReorderRequestOrder.ts';

export interface CreateFieldRuleReorderRequest {
  order: Array<CreateFieldRuleReorderRequestOrder>;
}

export function CreateFieldRuleReorderRequestFromJSON(json: any): CreateFieldRuleReorderRequest {
  return CreateFieldRuleReorderRequestFromJSONTyped(json, false);
}

export function CreateFieldRuleReorderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleReorderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': ((json['order'] as Array<any>).map(CreateFieldRuleReorderRequestOrderFromJSON)),
  };
}

export function CreateFieldRuleReorderRequestToJSON(value?: CreateFieldRuleReorderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': ((value.order as Array<any>).map(CreateFieldRuleReorderRequestOrderToJSON)),
  };
}

