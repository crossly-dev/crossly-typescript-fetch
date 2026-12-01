import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountSalesItemWorkflow,
  ListDiscountSalesItemWorkflowFromJSON,
  ListDiscountSalesItemWorkflowFromJSONTyped,
  ListDiscountSalesItemWorkflowToJSON,
} from './ListDiscountSalesItemWorkflow.ts';

export interface ListDiscountSalesItem {
  id: string;
  name: string;
  status: ListDiscountSalesItemStatusEnum;
  percentOff?: number | null;
  fixedPriceCents?: number | null;
  startsAt: string;
  endsAt: string;
  platforms: Array<string>;
  listingCount: number;
  workflow?: ListDiscountSalesItemWorkflow | null;
}

export enum ListDiscountSalesItemStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Ended = 'ended'
}

export function ListDiscountSalesItemFromJSON(json: any): ListDiscountSalesItem {
  return ListDiscountSalesItemFromJSONTyped(json, false);
}

export function ListDiscountSalesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountSalesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'status': json['status'],
    'percentOff': !exists(json, 'percentOff') ? undefined : json['percentOff'],
    'fixedPriceCents': !exists(json, 'fixedPriceCents') ? undefined : json['fixedPriceCents'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'platforms': json['platforms'],
    'listingCount': json['listingCount'],
    'workflow': !exists(json, 'workflow') ? undefined : ListDiscountSalesItemWorkflowFromJSON(json['workflow']),
  };
}

export function ListDiscountSalesItemToJSON(value?: ListDiscountSalesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'status': value.status,
    'percentOff': value.percentOff,
    'fixedPriceCents': value.fixedPriceCents,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'platforms': value.platforms,
    'listingCount': value.listingCount,
    'workflow': ListDiscountSalesItemWorkflowToJSON(value.workflow),
  };
}

