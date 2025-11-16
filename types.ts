import type { ReactNode } from 'react';

export interface Module {
  id: number;
  title: string;
  description: string;
  // User can replace this with an image URL if preferred
  // FIX: Use ReactNode to correctly type JSX elements and resolve the "Cannot find namespace 'JSX'" error.
  icon: ReactNode;
}

export interface Prayer {
  id: number;
  title: string;
  duration: string;
  cover: string;
  audioSrc: string;
}

// This type definition is based on the Supabase database schema.
// You can generate this automatically using the Supabase CLI:
// npx supabase gen types typescript --project-id <your-project-id> > types.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      modules: {
        Row: {
          created_at: string
          description: string | null
          id: number
          title: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          title?: string
        }
        Relationships: []
      }
      user_modules: {
        Row: {
          completed: boolean
          created_at: string
          module_id: number
          user_id: string
        }
        Insert: {
          completed?: boolean
          created_at?: string
          module_id: number
          user_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          module_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_modules_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_modules_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}