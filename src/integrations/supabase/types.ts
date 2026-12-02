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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      abandoned_carts: {
        Row: {
          created_at: string
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string
          items: NonNullable<Json>
          last_interaction: string
          recovered: boolean | null
          session_id: string | null
          total_amount: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items: NonNullable<Json>
          last_interaction?: string
          recovered?: boolean | null
          session_id?: string | null
          total_amount: number
          user_id?: string | null
        }
        Update: {
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          last_interaction?: string
          recovered?: boolean | null
          session_id?: string | null
          total_amount?: number
          user_id?: string | null
        }
        Relationships: []
      }
      banner_slides: {
        Row: {
          created_at: string | null
          cta_text: string | null
          display_order: number | null
          id: number
          interval_seconds: number | null
          is_active: boolean | null
          link: string | null
          mobile_url: string | null
          title: string | null
          type: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          cta_text?: string | null
          display_order?: number | null
          id?: number
          interval_seconds?: number | null
          is_active?: boolean | null
          link?: string | null
          mobile_url?: string | null
          title?: string | null
          type?: string
          url: string
        }
        Update: {
          created_at?: string | null
          cta_text?: string | null
          display_order?: number | null
          id?: number
          interval_seconds?: number | null
          is_active?: boolean | null
          link?: string | null
          mobile_url?: string | null
          title?: string | null
          type?: string
          url?: string
        }
        Relationships: []
      }
      bolsa_uniforme_payments: {
        Row: {
          created_at: string
          customer_email: string | null
          customer_name: string
          customer_phone: string
          id: string
          items: NonNullable<Json>
          notes: string | null
          order_id: string | null
          password: string | null
          processed_at: string | null
          processed_by: string | null
          qr_code_image: string
          remainder_amount: number
          shipping_address: Json | null
          shipping_amount: number
          shipping_payment_status: string | null
          status: string
          total_amount: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_email?: string | null
          customer_name: string
          customer_phone: string
          id?: string
          items: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          password?: string | null
          processed_at?: string | null
          processed_by?: string | null
          qr_code_image: string
          remainder_amount?: number
          shipping_address?: Json | null
          shipping_amount?: number
          shipping_payment_status?: string | null
          status?: string
          total_amount: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          order_id?: string | null
          password?: string | null
          processed_at?: string | null
          processed_by?: string | null
          qr_code_image?: string
          remainder_amount?: number
          shipping_address?: Json | null
          shipping_amount?: number
          shipping_payment_status?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bolsa_uniforme_payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      cart_items: {
        Row: {
          created_at: string
          id: string
          price: number
          product_id: number
          product_image: string
          product_name: string
          quantity: number
          school_slug: string
          session_id: string | null
          size: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          price: number
          product_id: number
          product_image: string
          product_name: string
          quantity?: number
          school_slug: string
          session_id?: string | null
          size: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          price?: number
          product_id?: number
          product_image?: string
          product_name?: string
          quantity?: number
          school_slug?: string
          session_id?: string | null
          size?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          product_id: number
          school_slug: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: number
          school_slug: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: number
          school_slug?: string
          user_id?: string
        }
        Relationships: []
      }
      feedbacks: {
        Row: {
          comment: string
          created_at: string
          id: string
          is_visible: boolean | null
          rating: number
          updated_at: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          is_visible?: boolean | null
          rating: number
          updated_at?: string
          user_id: string
          user_name: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          is_visible?: boolean | null
          rating?: number
          updated_at?: string
          user_id?: string
          user_name?: string
        }
        Relationships: []
      }
      melhor_envio_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          id: string
          refresh_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          id?: string
          refresh_token: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          id?: string
          refresh_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          price: number
          product_id: number
          product_image: string
          product_name: string
          quantity: number
          size: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          price: number
          product_id: number
          product_image: string
          product_name: string
          quantity: number
          size: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          price?: number
          product_id?: number
          product_image?: string
          product_name?: string
          quantity?: number
          size?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string
          id: string
          payment_method: string | null
          payment_provider_id: string | null
          shipping: number
          shipping_address: Json | null
          status: string
          subtotal: number
          total: number
          tracking_code: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          payment_method?: string | null
          payment_provider_id?: string | null
          shipping?: number
          shipping_address?: Json | null
          status?: string
          subtotal: number
          total: number
          tracking_code?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          payment_method?: string | null
          payment_provider_id?: string | null
          shipping?: number
          shipping_address?: Json | null
          status?: string
          subtotal?: number
          total?: number
          tracking_code?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      product_stock: {
        Row: {
          id: number
          product_id: number
          quantity: number
          size: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          product_id: number
          quantity?: number
          size: string
          updated_at?: string
        }
        Update: {
          id?: number
          product_id?: number
          quantity?: number
          size?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_stock_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          allows_embroidery: boolean | null
          category: string | null
          created_at: string
          description: string | null
          display_order: number | null
          free_shipping: boolean
          id: number
          image_url: string | null
          images: string[] | null
          is_active: boolean | null
          model_info: Json | null
          name: string
          pkg_height_cm: number | null
          pkg_length_cm: number | null
          pkg_width_cm: number | null
          price: number
          school_slug: string
          show_size_finder: boolean
          similar_products: number[] | null
          sizes: string[] | null
          updated_at: string
          variations: Json | null
          weight_g: number | null
        }
        ComputedFields: never
        Insert: {
          allows_embroidery?: boolean | null
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          free_shipping?: boolean
          id?: number
          image_url?: string | null
          images?: string[] | null
          is_active?: boolean | null
          model_info?: Json | null
          name: string
          pkg_height_cm?: number | null
          pkg_length_cm?: number | null
          pkg_width_cm?: number | null
          price: number
          school_slug: string
          show_size_finder?: boolean
          similar_products?: number[] | null
          sizes?: string[] | null
          updated_at?: string
          variations?: Json | null
          weight_g?: number | null
        }
        Update: {
          allows_embroidery?: boolean | null
          category?: string | null
          created_at?: string
          description?: string | null
          display_order?: number | null
          free_shipping?: boolean
          id?: number
          image_url?: string | null
          images?: string[] | null
          is_active?: boolean | null
          model_info?: Json | null
          name?: string
          pkg_height_cm?: number | null
          pkg_length_cm?: number | null
          pkg_width_cm?: number | null
          price?: number
          school_slug?: string
          show_size_finder?: boolean
          similar_products?: number[] | null
          sizes?: string[] | null
          updated_at?: string
          variations?: Json | null
          weight_g?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          cpf: string | null
          created_at: string
          email: string
          id: string
          name: string
          phone: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cpf?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          phone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cpf?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_activities: {
        Row: {
          activity_type: string
          created_at: string
          description: string
          id: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type: string
          created_at?: string
          description: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string
          description?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
