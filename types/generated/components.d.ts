import type { Schema, Struct } from '@strapi/strapi';

export interface SharedCommonContactBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_contact_blocks';
  info: {
    displayName: 'common.contact-block';
  };
  attributes: {
    addressIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    addressLineOne: Schema.Attribute.String;
    addressLineText: Schema.Attribute.String;
    addressLineTwo: Schema.Attribute.String;
    addressLink: Schema.Attribute.String;
    contactButtonLink: Schema.Attribute.String;
    contactButtonText: Schema.Attribute.String;
    contactIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    contactUsHeading: Schema.Attribute.String;
    mapEmbedSrc: Schema.Attribute.String;
    mapEmbedTitle: Schema.Attribute.String;
    openingHours: Schema.Attribute.String;
    openingHoursHeading: Schema.Attribute.String;
    openingHoursIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    openingHoursText: Schema.Attribute.String;
    telephone: Schema.Attribute.String;
  };
}

export interface SharedCommonCookieSettings extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_cookie_settings';
  info: {
    displayName: 'common.cookie-settings';
  };
  attributes: {
    acceptLabel: Schema.Attribute.String;
    body: Schema.Attribute.String;
    privacyLinkLabel: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedCommonSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_seos';
  info: {
    displayName: 'common.seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String;
    ogImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedCommonSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_social_links';
  info: {
    displayName: 'common.social-link';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'> &
      Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCommonTextLine extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_text_lines';
  info: {
    displayName: 'common.text-line';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedContactSubjectOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_contact_subject_options';
  info: {
    displayName: 'contact.subject-option';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedQuickActions extends Struct.ComponentSchema {
  collectionName: 'components_shared_quick_actions';
  info: {
    displayName: 'quickActions';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface SharedTeamScheduleEntry extends Struct.ComponentSchema {
  collectionName: 'components_shared_team_schedule_entries';
  info: {
    displayName: 'team.schedule-entry';
  };
  attributes: {
    afternoon: Schema.Attribute.String;
    closed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    day: Schema.Attribute.Enumeration<
      ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
    >;
    morning: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.common-contact-block': SharedCommonContactBlock;
      'shared.common-cookie-settings': SharedCommonCookieSettings;
      'shared.common-seo': SharedCommonSeo;
      'shared.common-social-link': SharedCommonSocialLink;
      'shared.common-text-line': SharedCommonTextLine;
      'shared.contact-subject-option': SharedContactSubjectOption;
      'shared.quick-actions': SharedQuickActions;
      'shared.team-schedule-entry': SharedTeamScheduleEntry;
    }
  }
}
