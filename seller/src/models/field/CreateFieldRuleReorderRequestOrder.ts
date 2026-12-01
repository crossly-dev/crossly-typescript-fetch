import { exists, mapValues } from '../../runtime.ts';
export interface CreateFieldRuleReorderRequestOrder {
  id: string;
  position: number;
}

export function CreateFieldRuleReorderRequestOrderFromJSON(json: any): CreateFieldRuleReorderRequestOrder {
  return CreateFieldRuleReorderRequestOrderFromJSONTyped(json, false);
}

export function CreateFieldRuleReorderRequestOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleReorderRequestOrder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'position': json['position'],
  };
}

export function CreateFieldRuleReorderRequestOrderToJSON(value?: CreateFieldRuleReorderRequestOrder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'position': value.position,
  };
}

