import pymysql, phpserialize
P='srw4n1_'
def conn(): return pymysql.connect(user='claude',password='x',database='wp',charset='utf8mb4',unix_socket='/run/mysqld/mysqld.sock')
def q(sql,args=None):
    c=conn(); cur=c.cursor(pymysql.cursors.DictCursor); cur.execute(sql.replace('{P}',P),args); r=cur.fetchall(); c.close(); return r
def unser(v):
    try: return phpserialize.loads(v.encode() if isinstance(v,str) else v, decode_strings=True, object_hook=phpserialize.phpobject)
    except Exception as e: return None
