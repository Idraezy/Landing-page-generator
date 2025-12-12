export type StyleType = 'modern' | 'minimal' | 'playful';

export interface GeneratorConfig {
  businessName: string;
  colorTheme: string;
  style: StyleType;
}

export interface TemplateProps {
  config: GeneratorConfig;
}
