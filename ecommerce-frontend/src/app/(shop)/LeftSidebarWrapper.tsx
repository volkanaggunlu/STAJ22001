import { getUser } from '@/lib/auth/actions'
import LeftSidebar from './LeftSidebar'
import { getUserSession } from '@/lib/auth/session'

export default async function LeftSidebarWrapper() {
  let user;
  if (await getUserSession()) {
    user = await getUser()
  }
  
  return <LeftSidebar user={user} />
}