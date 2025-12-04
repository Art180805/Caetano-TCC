/* 
 * KV Store - banco key-value simples usando postgres
 * 
 * Schema da tabela no supabase:
 * CREATE TABLE kv_store_371f376f (
 *   key TEXT NOT NULL PRIMARY KEY,
 *   value JSONB NOT NULL
 * );
 */

import { createClient } from "jsr:@supabase/supabase-js@2.49.8";

// cria cliente supabase com as credenciais de admin
const client = () => createClient(
  Deno.env.get("SUPABASE_URL"),
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
);

// salva um valor (upsert = insert ou update)
export const set = async (key: string, value: any): Promise<void> => {
  const supabase = client()
  const { error } = await supabase.from("kv_store_371f376f").upsert({
    key,
    value
  });
  if (error) {
    throw new Error(error.message);
  }
};

// pega um valor pela chave
export const get = async (key: string): Promise<any> => {
  const supabase = client()
  const { data, error } = await supabase.from("kv_store_371f376f").select("value").eq("key", key).maybeSingle();
  if (error) {
    throw new Error(error.message);
  }
  return data?.value;
};

// deleta um valor
export const del = async (key: string): Promise<void> => {
  const supabase = client()
  const { error } = await supabase.from("kv_store_371f376f").delete().eq("key", key);
  if (error) {
    throw new Error(error.message);
  }
};

// salva varios valores de uma vez (batch)
export const mset = async (keys: string[], values: any[]): Promise<void> => {
  const supabase = client()
  const { error } = await supabase.from("kv_store_371f376f").upsert(keys.map((k, i) => ({ key: k, value: values[i] })));
  if (error) {
    throw new Error(error.message);
  }
};

// pega varios valores de uma vez
export const mget = async (keys: string[]): Promise<any[]> => {
  const supabase = client()
  const { data, error } = await supabase.from("kv_store_371f376f").select("value").in("key", keys);
  if (error) {
    throw new Error(error.message);
  }
  return data?.map((d) => d.value) ?? [];
};

// deleta varios valores de uma vez
export const mdel = async (keys: string[]): Promise<void> => {
  const supabase = client()
  const { error } = await supabase.from("kv_store_371f376f").delete().in("key", keys);
  if (error) {
    throw new Error(error.message);
  }
};

// busca por prefixo - ex: getByPrefix('agendamento:') pega todos agendamentos
export const getByPrefix = async (prefix: string): Promise<any[]> => {
  const supabase = client()
  const { data, error } = await supabase.from("kv_store_371f376f").select("key, value").like("key", prefix + "%");
  if (error) {
    throw new Error(error.message);
  }
  return data?.map((d) => d.value) ?? [];
};
