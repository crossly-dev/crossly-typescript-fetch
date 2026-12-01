import { exists, mapValues } from '../../runtime.ts';
export interface GetPublicTemplateResponseTemplate {
  id: string;
  scope: string;
  name: string;
  notes?: string | null;
  description?: string | null;
  descriptionVariants?: Array<string> | null;
  title?: string | null;
  titleVariants?: Array<string> | null;
  brand?: string | null;
  condition?: string | null;
  color?: string | null;
  material?: string | null;
  size?: string | null;
  sizeSystem?: string | null;
  weightOz?: number | null;
  department?: string | null;
  gender?: string | null;
  style?: string | null;
  pattern?: string | null;
  itemType?: string | null;
  tags?: Array<string> | null;
  createdAt: Date;
}

export function GetPublicTemplateResponseTemplateFromJSON(json: any): GetPublicTemplateResponseTemplate {
  return GetPublicTemplateResponseTemplateFromJSONTyped(json, false);
}

export function GetPublicTemplateResponseTemplateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicTemplateResponseTemplate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'scope': json['scope'],
    'name': json['name'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'descriptionVariants': !exists(json, 'descriptionVariants') ? undefined : json['descriptionVariants'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'titleVariants': !exists(json, 'titleVariants') ? undefined : json['titleVariants'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetPublicTemplateResponseTemplateToJSON(value?: GetPublicTemplateResponseTemplate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'scope': value.scope,
    'name': value.name,
    'notes': value.notes,
    'description': value.description,
    'descriptionVariants': value.descriptionVariants,
    'title': value.title,
    'titleVariants': value.titleVariants,
    'brand': value.brand,
    'condition': value.condition,
    'color': value.color,
    'material': value.material,
    'size': value.size,
    'sizeSystem': value.sizeSystem,
    'weightOz': value.weightOz,
    'department': value.department,
    'gender': value.gender,
    'style': value.style,
    'pattern': value.pattern,
    'itemType': value.itemType,
    'tags': value.tags,
    'createdAt': (value.createdAt.toISOString()),
  };
}

