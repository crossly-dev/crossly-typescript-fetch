import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountSalesItemWorkflow,
  ListDiscountSalesItemWorkflowFromJSON,
  ListDiscountSalesItemWorkflowFromJSONTyped,
  ListDiscountSalesItemWorkflowToJSON,
} from '../discount/ListDiscountSalesItemWorkflow.ts';

export interface ListWorkflowSaleActiveItem {
  id: string;
  name: string;
  /**
   * Whole percent off; 0 for a fixed-price sale.
   */
  percentOff: number;
  percentOffBps: number;
  /**
   * The one sale price of a fixed-price sale, else null.
   */
  fixedPriceCents?: number | null;
  startsAt: string;
  endsAt: string;
  platforms: Array<string>;
  status: ListWorkflowSaleActiveItemStatusEnum;
  /**
   * Platform listings the sale covers now.
   */
  listingCount: number;
  scope: string;
  workflow?: ListDiscountSalesItemWorkflow | null;
}

export enum ListWorkflowSaleActiveItemStatusEnum {
  Live = 'live',
  Upcoming = 'upcoming'
}

export function ListWorkflowSaleActiveItemFromJSON(json: any): ListWorkflowSaleActiveItem {
  return ListWorkflowSaleActiveItemFromJSONTyped(json, false);
}

export function ListWorkflowSaleActiveItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowSaleActiveItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'percentOff': json['percentOff'],
    'percentOffBps': json['percentOffBps'],
    'fixedPriceCents': !exists(json, 'fixedPriceCents') ? undefined : json['fixedPriceCents'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'platforms': json['platforms'],
    'status': json['status'],
    'listingCount': json['listingCount'],
    'scope': json['scope'],
    'workflow': !exists(json, 'workflow') ? undefined : ListDiscountSalesItemWorkflowFromJSON(json['workflow']),
  };
}

export function ListWorkflowSaleActiveItemToJSON(value?: ListWorkflowSaleActiveItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'percentOff': value.percentOff,
    'percentOffBps': value.percentOffBps,
    'fixedPriceCents': value.fixedPriceCents,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'platforms': value.platforms,
    'status': value.status,
    'listingCount': value.listingCount,
    'scope': value.scope,
    'workflow': ListDiscountSalesItemWorkflowToJSON(value.workflow),
  };
}

