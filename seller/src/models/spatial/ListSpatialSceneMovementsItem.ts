import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialSceneMovementsItem {
  id: string;
  at: string;
  kind: string;
  source: string;
  quantity: number;
  itemId: string;
  unitId?: string | null;
  title?: string | null;
  fromNodeId?: string | null;
  toNodeId?: string | null;
  fromCode?: string | null;
  toCode?: string | null;
  /**
   * NULL when nothing human did it, OR when attribution is redacted for this
   * caller. `actorsRedacted` on the payload distinguishes the two.
   */
  actorId?: string | null;
}

export function ListSpatialSceneMovementsItemFromJSON(json: any): ListSpatialSceneMovementsItem {
  return ListSpatialSceneMovementsItemFromJSONTyped(json, false);
}

export function ListSpatialSceneMovementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneMovementsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'at': json['at'],
    'kind': json['kind'],
    'source': json['source'],
    'quantity': json['quantity'],
    'itemId': json['itemId'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'fromNodeId': !exists(json, 'fromNodeId') ? undefined : json['fromNodeId'],
    'toNodeId': !exists(json, 'toNodeId') ? undefined : json['toNodeId'],
    'fromCode': !exists(json, 'fromCode') ? undefined : json['fromCode'],
    'toCode': !exists(json, 'toCode') ? undefined : json['toCode'],
    'actorId': !exists(json, 'actorId') ? undefined : json['actorId'],
  };
}

export function ListSpatialSceneMovementsItemToJSON(value?: ListSpatialSceneMovementsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'at': value.at,
    'kind': value.kind,
    'source': value.source,
    'quantity': value.quantity,
    'itemId': value.itemId,
    'unitId': value.unitId,
    'title': value.title,
    'fromNodeId': value.fromNodeId,
    'toNodeId': value.toNodeId,
    'fromCode': value.fromCode,
    'toCode': value.toCode,
    'actorId': value.actorId,
  };
}

