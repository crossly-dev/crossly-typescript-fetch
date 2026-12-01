import { exists, mapValues } from '../../runtime.ts';
export interface ListMeTemplatesItem {
  id: string;
  brand?: string | null;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  description?: string | null;
  notes?: string | null;
  isDefault: boolean;
  condition?: string | null;
  size?: string | null;
  material?: string | null;
  style?: string | null;
  pattern?: string | null;
  department?: string | null;
  gender?: string | null;
  itemType?: string | null;
  sizeSystem?: string | null;
  color?: string | null;
  tags?: Array<string> | null;
  sortOrder: number;
  weightOz?: number | null;
  title?: string | null;
  scope: string;
  descriptionVariants?: Array<string> | null;
  titleVariants?: Array<string> | null;
  defaultForCategory?: string | null;
  defaultForAll: boolean;
  shareToken?: string | null;
}

export function ListMeTemplatesItemFromJSON(json: any): ListMeTemplatesItem {
  return ListMeTemplatesItemFromJSONTyped(json, false);
}

export function ListMeTemplatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMeTemplatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'isDefault': json['isDefault'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'sortOrder': json['sortOrder'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'scope': json['scope'],
    'descriptionVariants': !exists(json, 'descriptionVariants') ? undefined : json['descriptionVariants'],
    'titleVariants': !exists(json, 'titleVariants') ? undefined : json['titleVariants'],
    'defaultForCategory': !exists(json, 'defaultForCategory') ? undefined : json['defaultForCategory'],
    'defaultForAll': json['defaultForAll'],
    'shareToken': !exists(json, 'shareToken') ? undefined : json['shareToken'],
  };
}

export function ListMeTemplatesItemToJSON(value?: ListMeTemplatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'brand': value.brand,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'description': value.description,
    'notes': value.notes,
    'isDefault': value.isDefault,
    'condition': value.condition,
    'size': value.size,
    'material': value.material,
    'style': value.style,
    'pattern': value.pattern,
    'department': value.department,
    'gender': value.gender,
    'itemType': value.itemType,
    'sizeSystem': value.sizeSystem,
    'color': value.color,
    'tags': value.tags,
    'sortOrder': value.sortOrder,
    'weightOz': value.weightOz,
    'title': value.title,
    'scope': value.scope,
    'descriptionVariants': value.descriptionVariants,
    'titleVariants': value.titleVariants,
    'defaultForCategory': value.defaultForCategory,
    'defaultForAll': value.defaultForAll,
    'shareToken': value.shareToken,
  };
}

