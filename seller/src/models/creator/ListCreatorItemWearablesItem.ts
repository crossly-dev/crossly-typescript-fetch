import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemWearablesItemChecks,
  ListCreatorItemWearablesItemChecksFromJSON,
  ListCreatorItemWearablesItemChecksFromJSONTyped,
  ListCreatorItemWearablesItemChecksToJSON,
} from './ListCreatorItemWearablesItemChecks.ts';
import {
  ListCreatorItemWearablesItemColourways,
  ListCreatorItemWearablesItemColourwaysFromJSON,
  ListCreatorItemWearablesItemColourwaysFromJSONTyped,
  ListCreatorItemWearablesItemColourwaysToJSON,
} from './ListCreatorItemWearablesItemColourways.ts';
import {
  ListCreatorItemWearablesItemCosmetics,
  ListCreatorItemWearablesItemCosmeticsFromJSON,
  ListCreatorItemWearablesItemCosmeticsFromJSONTyped,
  ListCreatorItemWearablesItemCosmeticsToJSON,
} from './ListCreatorItemWearablesItemCosmetics.ts';
import {
  ListCreatorItemWearablesItemTemplate,
  ListCreatorItemWearablesItemTemplateFromJSON,
  ListCreatorItemWearablesItemTemplateFromJSONTyped,
  ListCreatorItemWearablesItemTemplateToJSON,
} from './ListCreatorItemWearablesItemTemplate.ts';

export interface ListCreatorItemWearablesItem {
  id: string;
  templateKey: string;
  template?: ListCreatorItemWearablesItemTemplate | null;
  slug: string;
  name: string;
  description?: string | null;
  colourways: Array<ListCreatorItemWearablesItemColourways>;
  priceCosm: number;
  maxSupply?: number | null;
  status: ListCreatorItemWearablesItemStatusEnum;
  checks: ListCreatorItemWearablesItemChecks;
  previewImageUrl?: string | null;
  reviewNote?: string | null;
  cosmetics: Array<ListCreatorItemWearablesItemCosmetics>;
  submittedAt?: string | null;
  updatedAt: string;
}

export enum ListCreatorItemWearablesItemStatusEnum {
  Draft = 'draft',
  Live = 'live',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Rejected = 'rejected'
}

export function ListCreatorItemWearablesItemFromJSON(json: any): ListCreatorItemWearablesItem {
  return ListCreatorItemWearablesItemFromJSONTyped(json, false);
}

export function ListCreatorItemWearablesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'templateKey': json['templateKey'],
    'template': !exists(json, 'template') ? undefined : ListCreatorItemWearablesItemTemplateFromJSON(json['template']),
    'slug': json['slug'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'colourways': ((json['colourways'] as Array<any>).map(ListCreatorItemWearablesItemColourwaysFromJSON)),
    'priceCosm': json['priceCosm'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'status': json['status'],
    'checks': ListCreatorItemWearablesItemChecksFromJSON(json['checks']),
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'cosmetics': ((json['cosmetics'] as Array<any>).map(ListCreatorItemWearablesItemCosmeticsFromJSON)),
    'submittedAt': !exists(json, 'submittedAt') ? undefined : json['submittedAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListCreatorItemWearablesItemToJSON(value?: ListCreatorItemWearablesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'templateKey': value.templateKey,
    'template': ListCreatorItemWearablesItemTemplateToJSON(value.template),
    'slug': value.slug,
    'name': value.name,
    'description': value.description,
    'colourways': ((value.colourways as Array<any>).map(ListCreatorItemWearablesItemColourwaysToJSON)),
    'priceCosm': value.priceCosm,
    'maxSupply': value.maxSupply,
    'status': value.status,
    'checks': ListCreatorItemWearablesItemChecksToJSON(value.checks),
    'previewImageUrl': value.previewImageUrl,
    'reviewNote': value.reviewNote,
    'cosmetics': ((value.cosmetics as Array<any>).map(ListCreatorItemWearablesItemCosmeticsToJSON)),
    'submittedAt': value.submittedAt,
    'updatedAt': value.updatedAt,
  };
}

