import Main from "@/components/Main/Main";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  return <Main claims={data?.claims} />;
}
