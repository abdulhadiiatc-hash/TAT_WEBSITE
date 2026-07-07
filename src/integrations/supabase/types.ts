export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      group_tickets: {
        Row: {
          ag_number: string | null
          airline: string
          bag: string | null
          created_at: string
          departure_date: string | null
          departure_time: string | null
          description: string | null
          destination: string
          featured: boolean
          flight_number: string | null
          group_size_min: number | null
          id: string
          meal: string | null
          origin: string
          price: number | null
          return_bag: string | null
          return_date: string | null
          return_flight_number: string | null
          return_time: string | null
          seats_available: number | null
          seats_booked: number | null
          slug: string
          status: string
          trip_type: string
          updated_at: string
        }
        Insert: {
          ag_number?: string | null
          airline: string
          bag?: string | null
          created_at?: string
          departure_date?: string | null
          departure_time?: string | null
          description?: string | null
          destination: string
          featured?: boolean
          flight_number?: string | null
          group_size_min?: number | null
          id?: string
          meal?: string | null
          origin: string
          price?: number | null
          return_bag?: string | null
          return_date?: string | null
          return_flight_number?: string | null
          return_time?: string | null
          seats_available?: number | null
          seats_booked?: number | null
          slug?: string
          status?: string
          trip_type?: string
          updated_at?: string
        }
        Update: {
          ag_number?: string | null
          airline?: string
          bag?: string | null
          created_at?: string
          departure_date?: string | null
          departure_time?: string | null
          description?: string | null
          destination?: string
          featured?: boolean
          flight_number?: string | null
          group_size_min?: number | null
          id?: string
          meal?: string | null
          origin?: string
          price?: number | null
          return_bag?: string | null
          return_date?: string | null
          return_flight_number?: string | null
          return_time?: string | null
          seats_available?: number | null
          seats_booked?: number | null
          slug?: string
          status?: string
          trip_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          query_type: string
          status: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          query_type: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          query_type?: string
          status?: string
        }
        Relationships: []
      }
      media: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          image_url: string
          sort_order: number
          storage_path: string | null
        }
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          image_url: string
          sort_order?: number
          storage_path?: string | null
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          image_url?: string
          sort_order?: number
          storage_path?: string | null
        }
        Relationships: []
      }
      site_documents: {
        Row: {
          file_name: string | null
          key: string
          updated_at: string
          url: string | null
        }
        Insert: {
          file_name?: string | null
          key: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          file_name?: string | null
          key?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      tours: {
        Row: {
          created_at: string
          description: string | null
          destination: string | null
          duration: string | null
          exclusions: string | null
          featured: boolean
          id: string
          inclusions: string | null
          itinerary: string | null
          price: number | null
          slug: string
          status: string
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          destination?: string | null
          duration?: string | null
          exclusions?: string | null
          featured?: boolean
          id?: string
          inclusions?: string | null
          itinerary?: string | null
          price?: number | null
          slug: string
          status?: string
          title: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          destination?: string | null
          duration?: string | null
          exclusions?: string | null
          featured?: boolean
          id?: string
          inclusions?: string | null
          itinerary?: string | null
          price?: number | null
          slug?: string
          status?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      umrah_packages: {
        Row: {
          created_at: string
          departure_date: string | null
          description: string | null
          duration_days: number | null
          featured: boolean
          id: string
          madina_hotel: string | null
          makkah_hotel: string | null
          meals_included: boolean
          package_name: string
          price: number | null
          slug: string
          status: string
          transport_included: boolean
          updated_at: string
          visa_included: boolean
        }
        Insert: {
          created_at?: string
          departure_date?: string | null
          description?: string | null
          duration_days?: number | null
          featured?: boolean
          id?: string
          madina_hotel?: string | null
          makkah_hotel?: string | null
          meals_included?: boolean
          package_name: string
          price?: number | null
          slug: string
          status?: string
          transport_included?: boolean
          updated_at?: string
          visa_included?: boolean
        }
        Update: {
          created_at?: string
          departure_date?: string | null
          description?: string | null
          duration_days?: number | null
          featured?: boolean
          id?: string
          madina_hotel?: string | null
          makkah_hotel?: string | null
          meals_included?: boolean
          package_name?: string
          price?: number | null
          slug?: string
          status?: string
          transport_included?: boolean
          updated_at?: string
          visa_included?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
