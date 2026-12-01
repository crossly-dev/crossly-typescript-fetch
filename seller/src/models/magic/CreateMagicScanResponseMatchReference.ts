import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMagicScanResponseMatchReferenceCatalog,
  CreateMagicScanResponseMatchReferenceCatalogFromJSON,
  CreateMagicScanResponseMatchReferenceCatalogFromJSONTyped,
  CreateMagicScanResponseMatchReferenceCatalogToJSON,
} from './CreateMagicScanResponseMatchReferenceCatalog.ts';
import {
  CreateMagicScanResponseMatchReferenceIdentifier,
  CreateMagicScanResponseMatchReferenceIdentifierFromJSON,
  CreateMagicScanResponseMatchReferenceIdentifierFromJSONTyped,
  CreateMagicScanResponseMatchReferenceIdentifierToJSON,
} from './CreateMagicScanResponseMatchReferenceIdentifier.ts';

/**
 * What every comp was gated and ranked against: the catalogue product the
 * identifier resolved to, else the eBay image match (scan/anchor.ts).
 */
export interface CreateMagicScanResponseMatchReference {
  title: string;
  brand?: string | null;
  hint?: string | null;
  /**
   * 'catalog' = an identifier resolved to exactly one catalogue product.
   */
  source: CreateMagicScanResponseMatchReferenceSourceEnum;
  identifier?: CreateMagicScanResponseMatchReferenceIdentifier | null;
  catalog?: CreateMagicScanResponseMatchReferenceCatalog | null;
}

export enum CreateMagicScanResponseMatchReferenceSourceEnum {
  Ebay = 'ebay',
  None = 'none',
  Catalog = 'catalog',
  Hint = 'hint'
}

export function CreateMagicScanResponseMatchReferenceFromJSON(json: any): CreateMagicScanResponseMatchReference {
  return CreateMagicScanResponseMatchReferenceFromJSONTyped(json, false);
}

export function CreateMagicScanResponseMatchReferenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseMatchReference {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'hint': !exists(json, 'hint') ? undefined : json['hint'],
    'source': json['source'],
    'identifier': !exists(json, 'identifier') ? undefined : CreateMagicScanResponseMatchReferenceIdentifierFromJSON(json['identifier']),
    'catalog': !exists(json, 'catalog') ? undefined : CreateMagicScanResponseMatchReferenceCatalogFromJSON(json['catalog']),
  };
}

export function CreateMagicScanResponseMatchReferenceToJSON(value?: CreateMagicScanResponseMatchReference | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'brand': value.brand,
    'hint': value.hint,
    'source': value.source,
    'identifier': CreateMagicScanResponseMatchReferenceIdentifierToJSON(value.identifier),
    'catalog': CreateMagicScanResponseMatchReferenceCatalogToJSON(value.catalog),
  };
}

