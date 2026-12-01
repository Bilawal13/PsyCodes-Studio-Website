export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'admin' | 'editor' | 'member';
export type InquiryStatus = 'new' | 'reviewed' | 'in_discovery' | 'contracted' | 'archived';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          role: UserRole;
          avatar_url: string | null;
          bio: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          role?: UserRole;
          avatar_url?: string | null;
          bio?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          role?: UserRole;
          avatar_url?: string | null;
          bio?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          id: string;
          slug: string;
          title: string;
          short_description: string;
          description: string;
          category: string;
          category_label: string;
          cover_image: string;
          logo: string | null;
          screenshots: string[];
          technologies: string[];
          features: string[];
          project_url: string | null;
          play_store_url: string | null;
          github_url: string | null;
          status: string;
          featured: boolean;
          published: boolean;
          display_order: number;
          engineering_challenge: string | null;
          core_architecture: string | null;
          runtime_target: string | null;
          state_paradigm: string | null;
          storage_engine: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          short_description: string;
          description: string;
          category: string;
          category_label: string;
          cover_image: string;
          logo?: string | null;
          screenshots?: string[];
          technologies?: string[];
          features?: string[];
          project_url?: string | null;
          play_store_url?: string | null;
          github_url?: string | null;
          status?: string;
          featured?: boolean;
          published?: boolean;
          display_order?: number;
          engineering_challenge?: string | null;
          core_architecture?: string | null;
          runtime_target?: string | null;
          state_paradigm?: string | null;
          storage_engine?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          title?: string;
          short_description?: string;
          description?: string;
          category?: string;
          category_label?: string;
          cover_image?: string;
          logo?: string | null;
          screenshots?: string[];
          technologies?: string[];
          features?: string[];
          project_url?: string | null;
          play_store_url?: string | null;
          github_url?: string | null;
          status?: string;
          featured?: boolean;
          published?: boolean;
          display_order?: number;
          engineering_challenge?: string | null;
          core_architecture?: string | null;
          runtime_target?: string | null;
          state_paradigm?: string | null;
          storage_engine?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      games: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string;
          category: string;
          category_label: string;
          thumbnail: string;
          cover_image: string;
          game_url: string | null;
          instructions: string | null;
          status: string;
          status_label: string;
          published: boolean;
          featured: boolean;
          display_order: number;
          engine_spec: string | null;
          runtime_target: string | null;
          controller_support: string | null;
          estimated_release: string | null;
          tech_details: string | null;
          hud_specs: Json;
          game_features: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          description: string;
          category?: string;
          category_label?: string;
          thumbnail: string;
          cover_image: string;
          game_url?: string | null;
          instructions?: string | null;
          status?: string;
          status_label?: string;
          published?: boolean;
          featured?: boolean;
          display_order?: number;
          engine_spec?: string | null;
          runtime_target?: string | null;
          controller_support?: string | null;
          estimated_release?: string | null;
          tech_details?: string | null;
          hud_specs?: Json;
          game_features?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          title?: string;
          description?: string;
          category?: string;
          category_label?: string;
          thumbnail?: string;
          cover_image?: string;
          game_url?: string | null;
          instructions?: string | null;
          status?: string;
          status_label?: string;
          published?: boolean;
          featured?: boolean;
          display_order?: number;
          engine_spec?: string | null;
          runtime_target?: string | null;
          controller_support?: string | null;
          estimated_release?: string | null;
          tech_details?: string | null;
          hud_specs?: Json;
          game_features?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          slug: string;
          title: string;
          discipline_tag: string;
          badge: string;
          category: string;
          description: string;
          icon: string;
          tech_stack: string[];
          deliverables: string[];
          features: Json;
          case_anchor: Json | null;
          reliability_metric: Json | null;
          display_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          discipline_tag?: string;
          badge?: string;
          category?: string;
          description: string;
          icon?: string;
          tech_stack?: string[];
          deliverables?: string[];
          features?: Json;
          case_anchor?: Json | null;
          reliability_metric?: Json | null;
          display_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          slug?: string;
          title?: string;
          discipline_tag?: string;
          badge?: string;
          category?: string;
          description?: string;
          icon?: string;
          tech_stack?: string[];
          deliverables?: string[];
          features?: Json;
          case_anchor?: Json | null;
          reliability_metric?: Json | null;
          display_order?: number;
          published?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          id: string;
          receipt_uid: string;
          full_name: string;
          email: string;
          company: string | null;
          whatsapp: string | null;
          project_type: string;
          budget_range: string;
          timeline: string | null;
          preferred_contact: string;
          description: string;
          nda_requested: boolean;
          status: InquiryStatus;
          notes: string | null;
          studio_email_sent_at: string | null;
          client_email_sent_at: string | null;
          email_dispatch_attempts: number;
          email_last_error: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          receipt_uid: string;
          full_name: string;
          email: string;
          company?: string | null;
          whatsapp?: string | null;
          project_type: string;
          budget_range?: string;
          timeline?: string | null;
          preferred_contact?: string;
          description: string;
          nda_requested?: boolean;
          status?: InquiryStatus;
          notes?: string | null;
          studio_email_sent_at?: string | null;
          client_email_sent_at?: string | null;
          email_dispatch_attempts?: number;
          email_last_error?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          receipt_uid?: string;
          full_name?: string;
          email?: string;
          company?: string | null;
          whatsapp?: string | null;
          project_type?: string;
          budget_range?: string;
          timeline?: string | null;
          preferred_contact?: string;
          description?: string;
          nda_requested?: boolean;
          status?: InquiryStatus;
          notes?: string | null;
          studio_email_sent_at?: string | null;
          client_email_sent_at?: string | null;
          email_dispatch_attempts?: number;
          email_last_error?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          source: string;
          status: 'subscribed' | 'unsubscribed';
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          source?: string;
          status?: 'subscribed' | 'unsubscribed';
          created_at?: string;
        };
        Update: {
          email?: string;
          source?: string;
          status?: 'subscribed' | 'unsubscribed';
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          key: string;
          value: Json;
          description: string | null;
          is_public: boolean;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          description?: string | null;
          is_public?: boolean;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          description?: string | null;
          is_public?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      get_public_services_catalog: {
        Args: Record<string, never>;
        Returns: {
          initialized: boolean;
          services: Json;
        }[];
      };
    };
    Enums: {
      user_role: UserRole;
      inquiry_status: InquiryStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
