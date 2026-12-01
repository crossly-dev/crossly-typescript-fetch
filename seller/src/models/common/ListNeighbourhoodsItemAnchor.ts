import { exists, mapValues } from '../../runtime.ts';
export interface ListNeighbourhoodsItemAnchor {
  kind: string;
  label: string;
}

export function ListNeighbourhoodsItemAnchorFromJSON(json: any): ListNeighbourhoodsItemAnchor {
  return ListNeighbourhoodsItemAnchorFromJSONTyped(json, false);
}

export function ListNeighbourhoodsItemAnchorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNeighbourhoodsItemAnchor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
  };
}

export function ListNeighbourhoodsItemAnchorToJSON(value?: ListNeighbourhoodsItemAnchor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
  };
}

