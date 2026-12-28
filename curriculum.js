// Lộ trình học và bài thực hành. Nạp sau mọi file bài học, trước app.js.
// Muốn đổi thứ tự hay chuyển bài sang chặng khác: chỉ sửa PATH. Số part trong lesson(...) không còn quyết định vị trí.
const PATH=[
 [['Chặng 1: Nền móng','Stage 1: Foundations'],['Vì sao phải phân tán, và cái giá phải trả.','Why we distribute at all, and what it costs.'],['scale','estimate','load-balancing','partial-failure','time','cap']],
 [['Chặng 2: Dữ liệu','Stage 2: Data'],['Từ một database chạy đúng, đến nhiều bản sao và nhiều mảnh.','From one correct database to many copies and many pieces.'],['storage','isolation','caching','redis','replication','repair','sharding']],
 [['Chặng 3: Đồng thuận','Stage 3: Agreement'],['Làm sao nhiều máy cùng tin một sự thật.','How many machines come to believe one truth.'],['consensus','coordination']],
 [['Chặng 4: Service và tin nhắn','Stage 4: Services and messages'],['Nối các service mà không mất tiền, mất tin hay mất đơn.','Connect services without losing money, messages or orders.'],['services','messaging','kafka-deep','rabbitmq','transactions','reliable-events','saga-deep','cqrs']],
 [['Chặng 5: Sống sót khi chạy thật','Stage 5: Surviving production'],['Chịu lỗi, bảo mật, ra bản mới và biết chuyện gì đang xảy ra.','Tolerate failure, stay secure, release safely and know what is going on.'],['resilience','availability','cells','security','kubernetes','observability']],
 [['Chặng 6: Làm kiến trúc sư','Stage 6: Working as an architect'],['Phương pháp, tám hệ thống thật, rồi hệ thống của bạn.','A method, real systems to dissect, then one of your own.'],['method','tinyurl','facebook','whatsapp','youtube','uber','amazon','google','big-system']]];
{const order=PATH.flatMap(p=>p[2]);
PARTS.splice(0,PARTS.length,...PATH.map(p=>[p[0],p[1]]));
PATH.forEach((p,i)=>p[2].forEach(id=>{const l=LESSONS.find(x=>x.id===id);if(l)l.part=i;else console.error('PATH: không có bài '+id)}));
LESSONS.forEach(l=>{if(!order.includes(l.id))console.error('Bài chưa nằm trong PATH: '+l.id)});
LESSONS.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))}

// LABS[id]={k:'code'|'paper',lv:0..2,t:tên,do:[việc cần làm],ok:cách biết đã xong,shop:1 nếu thuộc dự án cửa hàng}
const LABS={},LV=[['Nhỏ','Small'],['Vừa','Medium'],['Lớn','Large']];
const lab=(id,k,lv,t,todo,ok,shop)=>LABS[id]={k,lv,t,do:todo,ok,shop};

/* Chặng 1 */
lab('scale','code',0,['Từ một server lên hai','From one server to two'],[
 ['Viết API nhỏ có đăng nhập, lưu phiên trong bộ nhớ của tiến trình.','Write a small API with login, keeping sessions in process memory.'],
 ['Chạy hai bản sau Nginx bằng Docker Compose. Xem người dùng bị văng ra khi nào.','Run two copies behind Nginx with Docker Compose. Watch when users get logged out.'],
 ['Chuyển phiên ra ngoài (Redis hoặc PostgreSQL).','Move sessions out (Redis or PostgreSQL).']],
 ['Tắt một trong hai bản, người dùng vẫn đăng nhập.','Stop either copy and users stay logged in.']);
lab('estimate','paper',0,['Ước lượng ba hệ thống','Estimate three systems'],[
 ['Tính QPS đọc, ghi, lúc đỉnh và dung lượng 5 năm cho: chat 10 triệu người dùng, web ảnh, hệ thống điểm danh công ty.','Work out read, write and peak QPS plus 5-year storage for: a 10-million-user chat, a photo site, a company attendance system.'],
 ['Ghi rõ từng giả định. Với mỗi hệ, trả lời: một PostgreSQL có đủ không?','Write every assumption down. For each: is one PostgreSQL enough?']],
 ['Người khác đọc giả định của bạn và tính ra cùng bậc độ lớn.','Someone else reads your assumptions and lands on the same order of magnitude.']);
lab('load-balancing','code',1,['Load balancer tự viết','Your own load balancer'],[
 ['Viết reverse proxy (hợp với Go) chia tải kiểu round robin cho 3 backend.','Write a reverse proxy (Go fits well) doing round robin over 3 backends.'],
 ['Cho một backend chậm thêm 500 ms. Đo p99.','Slow one backend by 500 ms. Measure p99.'],
 ['Thêm least connections và health check. Đo lại.','Add least connections and health checks. Measure again.']],
 ['p99 giảm rõ khi đổi thuật toán, và backend chết bị loại khỏi vòng chia.','p99 drops clearly with the new algorithm, and dead backends leave the rotation.']);
lab('partial-failure','code',1,['Thanh toán không trừ hai lần','A payment that never charges twice'],[
 ['Viết API trừ tiền. Cho server xử lý xong rồi cố tình cắt kết nối trước khi trả lời.','Write a charge API. Make the server finish the work, then drop the connection before replying.'],
 ['Client tự thử lại. Xem tiền bị trừ mấy lần.','Let the client retry. Count the charges.'],
 ['Thêm idempotency key với ràng buộc UNIQUE, lưu cả kết quả để trả lại lần sau.','Add an idempotency key with a UNIQUE constraint and store the result to return next time.']],
 ['Gửi cùng một key 50 lần song song, chỉ có đúng một lần trừ tiền.','Send the same key 50 times in parallel: exactly one charge.']);
lab('time','code',0,['Đồng hồ Lamport và vector','Lamport and vector clocks'],[
 ['Mô phỏng 3 tiến trình gửi tin cho nhau, mỗi tiến trình có đồng hồ lệch vài giây.','Simulate 3 processes exchanging messages, each with a clock a few seconds off.'],
 ['Sắp xếp theo giờ máy và tìm chỗ “trả lời trước câu hỏi”.','Sort by wall clock and find a reply that precedes its question.'],
 ['Thêm Lamport clock, rồi vector clock.','Add Lamport clocks, then vector clocks.']],
 ['Chương trình chỉ ra được cặp sự kiện nào là đồng thời.','Your program can name which pairs of events are concurrent.']);
lab('cap','code',1,['Cắt mạng và nhìn','Cut the network and watch'],[
 ['Viết kho key-value 2 bản sao, có công tắc “cắt mạng” giữa hai bản.','Write a 2-replica key-value store with a switch that cuts the link between them.'],
 ['Làm hai chế độ khi mạng đứt: từ chối ghi, hoặc cứ nhận ghi.','Build two modes for the split: refuse writes, or accept them.'],
 ['Nối mạng lại. Chế độ thứ hai gặp chuyện gì?','Reconnect. What happens in the second mode?']],
 ['Bạn kể được một sản phẩm hợp với từng chế độ, và vì sao.','You can name a product that suits each mode, and say why.']);

/* Chặng 2 */
lab('storage','code',1,['Kho key-value kiểu LSM','An LSM key-value store'],[
 ['Ghi vào WAL rồi vào map trong RAM. Đủ lớn thì xả ra file đã sắp xếp.','Write to a WAL, then an in-memory map. When large enough, flush to a sorted file.'],
 ['Đọc: tìm từ mới đến cũ. Thêm compaction gộp file.','Reads search newest to oldest. Add compaction to merge files.'],
 ['Giết tiến trình bằng <code>kill -9</code> giữa lúc ghi.','Kill the process with <code>kill -9</code> in the middle of writes.']],
 ['Khởi động lại, mọi lệnh ghi đã báo thành công vẫn còn.','After a restart every acknowledged write is still there.']);
lab('isolation','code',1,['Tự tay làm sai kho hàng','Corrupt the stock on purpose'],[
 ['Mở hai cửa sổ <code>psql</code>, tái hiện lost update và write skew bằng tay.','Open two <code>psql</code> windows and reproduce lost update and write skew by hand.'],
 ['Viết code 100 luồng cùng mua món hàng còn 10 cái, kiểu đọc rồi ghi.','Write code where 100 threads buy an item with 10 left, using read-then-write.'],
 ['Chữa bằng 3 cách: cập nhật nguyên tử, cột version, Serializable có thử lại. Đo thời gian từng cách.','Fix it 3 ways: atomic update, version column, Serializable with retries. Time each one.']],
 ['Cả ba cách bán đúng 10 cái qua 20 lần chạy, và bạn biết cách nào nhanh nhất ở đây.','All three sell exactly 10 over 20 runs, and you know which was fastest here.'],1);
lab('caching','code',1,['Cache stampede','Cache stampede'],[
 ['Thêm cache-aside vào trang sản phẩm, đếm số truy vấn database.','Add cache-aside to a product page and count database queries.'],
 ['Cho 500 request đến đúng lúc key hết hạn. Đếm lại.','Send 500 requests at the moment a key expires. Count again.'],
 ['Chữa: chỉ một request được nạp lại, và TTL có phần ngẫu nhiên.','Fix it: let one request refill, and add jitter to the TTL.']],
 ['500 request cùng lúc chỉ tạo 1 truy vấn cho mỗi server.','500 simultaneous requests cause 1 query per server.'],1);
lab('redis','code',1,['Rate limiter với Redis','A rate limiter with Redis'],[
 ['Viết token bucket bằng script Lua, dùng chung cho 3 server.','Write a token bucket as a Lua script shared by 3 servers.'],
 ['Thử bản làm bằng GET rồi SET và xem nó cho lọt bao nhiêu.','Try a GET-then-SET version and see how much leaks through.'],
 ['Tắt Redis giữa chừng. API của bạn làm gì?','Stop Redis midway. What does your API do?']],
 ['Giới hạn đúng khi gọi song song vào cả 3 server, và Redis chết thì API vẫn trả lời.','The limit holds under parallel calls to all 3 servers, and the API still answers with Redis down.'],1);
lab('replication','code',1,['Đọc từ replica','Reading from a replica'],[
 ['Dựng PostgreSQL một primary, một replica bằng Docker.','Run PostgreSQL with one primary and one replica in Docker.'],
 ['Ghi vào primary rồi đọc ngay ở replica 10.000 lần. Đếm số lần đọc phải dữ liệu cũ (thêm tải nếu chưa thấy).','Write to the primary and read the replica at once, 10,000 times. Count stale reads (add load if you see none).'],
 ['Làm read-your-writes: vừa ghi xong thì đọc từ primary, hoặc chờ replica theo kịp LSN.','Implement read-your-writes: read the primary after a write, or wait until the replica reaches the LSN.']],
 ['Người vừa ghi không bao giờ thấy dữ liệu cũ, còn các lượt đọc khác vẫn đi vào replica.','A writer never sees stale data, while other reads still use the replica.']);
lab('repair','code',1,['Merkle tree','Merkle tree'],[
 ['Tạo hai bản dữ liệu 1 triệu key, làm lệch 5 key bất kỳ.','Create two copies of 1 million keys and change 5 at random.'],
 ['Dựng cây hash cho mỗi bản, so từ gốc xuống.','Build a hash tree for each and compare from the root down.'],
 ['Xoá một key ở một bản, không dùng tombstone, rồi đồng bộ. Chuyện gì xảy ra?','Delete a key on one copy without a tombstone, then sync. What happens?']],
 ['Tìm đúng 5 key mà chỉ so vài trăm hash, và bạn giải thích được vì sao key đã xoá sống lại.','It finds the 5 keys comparing only a few hundred hashes, and you can explain why the deleted key returned.']);
lab('sharding','code',1,['Vòng consistent hashing','A consistent hash ring'],[
 ['Chia 1 triệu key cho 4 máy bằng <code>hash % N</code>. Thêm máy thứ 5, đếm key phải dời.','Spread 1 million keys over 4 nodes with <code>hash % N</code>. Add a fifth and count moved keys.'],
 ['Làm lại bằng vòng hash, rồi thêm virtual node.','Repeat with a hash ring, then add virtual nodes.'],
 ['Cho một key chiếm 30% lượt truy cập. Vòng hash có giúp được không?','Give one key 30% of the traffic. Does the ring help?']],
 ['Số key phải dời giảm từ khoảng 80% xuống khoảng 20%.','Moved keys fall from about 80% to about 20%.']);

/* Chặng 3 */
lab('consensus','code',2,['Raft thu nhỏ','Tiny Raft'],[
 ['Làm phần bầu leader trước: term, phiếu bầu, thời gian chờ ngẫu nhiên.','Do leader election first: terms, votes, randomised timeouts.'],
 ['Thêm sao chép log và commit khi đủ đa số.','Add log replication and majority commit.'],
 ['Viết test giết leader và cắt mạng ngẫu nhiên. Bộ lab MIT 6.5840 (Go) có sẵn test rất tốt.','Write tests that kill leaders and cut links at random. The MIT 6.5840 labs (Go) ship excellent tests.']],
 ['Chạy test 100 lần liên tiếp, không bao giờ mất mục đã commit và không bao giờ có hai leader trong một term.','100 test runs in a row: no committed entry lost, never two leaders in one term.']);
lab('coordination','code',1,['Khoá có fencing token','A lock with fencing tokens'],[
 ['Dùng etcd cấp lease cho worker. Cho worker ngủ lâu hơn hạn lease rồi mới ghi.','Use etcd to lease a lock to a worker. Make it sleep past the lease before writing.'],
 ['Nhìn hai worker cùng ghi.','Watch two workers both write.'],
 ['Lấy revision làm token, và cho nơi lưu dữ liệu từ chối token cũ.','Use the revision as a token and make the storage reject older ones.']],
 ['Worker ngủ quên bị từ chối ghi, dù nó vẫn tưởng mình giữ khoá.','The sleepy worker’s write is refused though it still believes it holds the lock.']);

/* Chặng 4 */
lab('services','code',1,['Khởi tạo cửa hàng: modular monolith','Start the shop: a modular monolith'],[
 ['Tạo repo cửa hàng với 3 module: đơn hàng, kho, thanh toán. Mỗi module có bảng riêng, chỉ gọi nhau qua interface.','Create the shop repo with 3 modules: orders, inventory, payments. Each owns its tables and calls others only through interfaces.'],
 ['Viết test chặn module này đọc bảng hay import ruột của module kia.','Write a test that stops one module importing another’s internals.'],
 ['Tách module thanh toán thành service riêng.','Extract payments into its own service.']],
 ['Tách xong mà code của hai module kia gần như không đổi.','After the split the other two modules barely change.'],1);
lab('messaging','code',1,['Queue bằng PostgreSQL','A queue in PostgreSQL'],[
 ['Làm bảng <code>jobs</code> và nhiều worker lấy việc bằng <code>FOR UPDATE SKIP LOCKED</code>.','Build a <code>jobs</code> table and several workers taking work with <code>FOR UPDATE SKIP LOCKED</code>.'],
 ['Thêm số lần thử, thời gian chờ, và trạng thái “dead”.','Add attempts, delays and a “dead” state.'],
 ['Giết một worker giữa lúc làm việc.','Kill a worker in the middle of a job.']],
 ['10 worker xử lý 10.000 việc, không sót việc nào. Bạn hiểu queue cần gì trước khi dùng Kafka.','10 workers finish 10,000 jobs with none missed. You now know what a queue needs before touching Kafka.'],1);
lab('kafka-deep','code',1,['Phá Kafka','Break Kafka'],[
 ['Dựng 3 broker, topic 6 partition, replication 3. Gửi 100.000 tin có số thứ tự.','Run 3 brokers and a topic with 6 partitions, replication 3. Send 100,000 numbered messages.'],
 ['Giết broker giữa chừng, so <code>acks=1</code> với <code>acks=all</code> và <code>min.insync.replicas=2</code>. Có thể phải thử vài lần mới thấy mất tin.','Kill a broker midway and compare <code>acks=1</code> with <code>acks=all</code> plus <code>min.insync.replicas=2</code>. Loss may take several tries to appear.'],
 ['Giết consumer trước khi commit offset. Đếm tin bị xử lý trùng.','Kill a consumer before it commits. Count the duplicates.']],
 ['Bạn có bảng số liệu của chính mình: cấu hình nào mất tin, cấu hình nào trùng tin.','You have your own table showing which settings lose messages and which duplicate them.'],1);
lab('rabbitmq','code',1,['Gửi email có thử lại','Email with retries'],[
 ['Tạo topic exchange và queue email. Worker gửi tới MailHog hoặc Mailpit chạy trong Docker.','Create a topic exchange and an email queue. The worker sends to MailHog or Mailpit in Docker.'],
 ['Cho 20% lượt gửi bị lỗi. Làm queue chờ 30 giây, quá 5 lần thì vào dead letter queue.','Fail 20% of sends. Add a 30-second wait queue, and a dead letter queue after 5 attempts.'],
 ['So prefetch 1 với 100 khi có một worker chậm.','Compare prefetch 1 and 100 with one slow worker.']],
 ['Một email lỗi không làm chậm email khác, và không email nào biến mất.','One failing email never delays the others, and none disappears.'],1);
lab('transactions','code',1,['Saga ngây thơ rồi làm nó hỏng','A naive saga, then break it'],[
 ['Đặt hàng qua 3 service: giữ hàng, trừ tiền, tạo vận đơn. Gọi HTTP lần lượt.','Place an order across 3 services: reserve, charge, ship. Call them over HTTP in turn.'],
 ['Lỗi thì gọi bước bù. Sau đó giết tiến trình điều phối ở giữa.','Compensate on errors. Then kill the coordinator midway.'],
 ['Ghi lại những trạng thái sai bạn thấy. Hai bài tiếp theo sẽ chữa chúng.','List the wrong states you find. The next two lessons fix them.']],
 ['Bạn chỉ ra được ít nhất 3 kiểu dữ liệu lệch và nguyên nhân từng kiểu.','You can show at least 3 kinds of mismatch and what caused each.'],1);
lab('reliable-events','code',1,['Outbox và inbox','Outbox and inbox'],[
 ['Ghi đơn hàng và dòng outbox trong một transaction. Viết bộ chuyển tiếp lên Kafka.','Write the order and an outbox row in one transaction. Write the relay to Kafka.'],
 ['Consumer lưu <code>event_id</code> và trừ kho trong một transaction.','The consumer stores <code>event_id</code> and reduces stock in one transaction.'],
 ['Viết script giết ngẫu nhiên từng tiến trình trong lúc tạo 5.000 đơn.','Write a script that randomly kills each process while 5,000 orders are created.']],
 ['Số đơn bằng số lần trừ kho, chạy lần nào cũng vậy.','Orders equal stock deductions, on every run.'],1);
lab('saga-deep','code',2,['Bộ điều phối saga','A saga orchestrator'],[
 ['Lưu máy trạng thái của đơn trong database. Lệnh và trả lời đi qua outbox và Kafka.','Keep the order’s state machine in the database. Commands and replies travel through the outbox and Kafka.'],
 ['Cho Payment thỉnh thoảng không trả lời. Xử lý <code>PAYMENT_UNKNOWN</code> bằng cách hỏi lại.','Make Payment sometimes never answer. Resolve <code>PAYMENT_UNKNOWN</code> by asking again.'],
 ['Viết script đối soát: tiền đã thu so với đơn đã trả.','Write a reconciliation script: money taken versus orders paid.']],
 ['Giết bất kỳ service nào vào bất kỳ lúc nào. Khi bật lại, mọi đơn đều kết thúc và đối soát khớp.','Kill any service at any time. Once restarted, every order finishes and the books match.'],1);
lab('cqrs','code',1,['Trang “Đơn hàng của tôi”','The “My orders” page'],[
 ['Viết consumer gộp sự kiện đơn hàng, thanh toán, giao hàng vào một bảng đọc.','Write a consumer merging order, payment and shipping events into one read table.'],
 ['Cho sự kiện đến sai thứ tự và trùng. Dùng số phiên bản để xử lý.','Deliver events out of order and twice. Handle it with version numbers.'],
 ['Xoá bảng đọc và dựng lại từ log trong lúc API vẫn chạy.','Drop the read table and rebuild it from the log while the API keeps running.']],
 ['Bảng dựng lại giống hệt bảng cũ.','The rebuilt table is identical to the old one.'],1);

/* Chặng 5 */
lab('resilience','code',1,['Circuit breaker','Circuit breaker'],[
 ['Cho Payment chậm 10 giây. Dùng k6 bắn tải và nhìn trang không liên quan cũng chết theo.','Slow Payment to 10 seconds. Load it with k6 and watch unrelated pages die too.'],
 ['Thêm lần lượt timeout, bulkhead, circuit breaker, thử lại có jitter. Đo sau mỗi bước.','Add timeout, bulkhead, circuit breaker and jittered retries one at a time. Measure after each.'],
 ['Tự viết circuit breaker một lần, sau đó mới dùng thư viện.','Write the breaker yourself once, then switch to a library.']],
 ['Payment chết, trang sản phẩm vẫn có p99 gần như bình thường.','With Payment dead, product pages keep a near-normal p99.'],1);
lab('availability','code',1,['Diễn tập mất database','A lost-database drill'],[
 ['Đặt mục tiêu RPO và RTO trước khi bắt đầu.','Set RPO and RTO targets before you start.'],
 ['Tắt primary, đưa replica lên thay, đo thời gian ngừng và số giao dịch mất.','Kill the primary, promote the replica, and measure downtime and lost transactions.'],
 ['Khôi phục từ backup sang một máy trống. Rất nhiều đội chưa từng thử bước này.','Restore a backup onto an empty machine. Many teams have never tried.']],
 ['Bạn có một trang hướng dẫn mà người khác làm theo được lúc 3 giờ sáng.','You have a one-page runbook someone else can follow at 3 a.m.'],1);
lab('cells','code',1,['Hai cell và một router','Two cells and a router'],[
 ['Chạy cửa hàng thành 2 bản Docker Compose độc lập.','Run the shop as 2 independent Docker Compose stacks.'],
 ['Viết router tra <code>customer_id</code> ra cell. Router phải chạy tiếp khi nơi lưu bảng tra bị tắt.','Write a router mapping <code>customer_id</code> to a cell. It must keep working when its lookup store is down.'],
 ['Dời một khách từ cell này sang cell kia mà không mất đơn.','Move one customer between cells without losing orders.']],
 ['Tắt hẳn một cell, khách ở cell kia không nhận ra gì.','Turn one cell off entirely; customers in the other notice nothing.'],1);
lab('security','code',1,['Khoá cửa hàng lại','Lock down the shop'],[
 ['Đăng nhập bằng Keycloak chạy trong Docker, luồng PKCE. API tự kiểm tra <code>iss</code>, <code>aud</code>, <code>exp</code>.','Sign in through Keycloak in Docker with PKCE. The API checks <code>iss</code>, <code>aud</code> and <code>exp</code>.'],
 ['Viết test: người dùng A xin đơn của người dùng B phải bị từ chối, ở <b>mọi</b> endpoint.','Write tests: user A asking for user B’s order is refused on <b>every</b> endpoint.'],
 ['Vẽ luồng dữ liệu và làm threat model STRIDE cho luồng thanh toán.','Draw the data flow and do a STRIDE threat model of the payment path.']],
 ['Test phân quyền chạy trong CI, và không có secret nào nằm trong Git.','Authorization tests run in CI and no secret lives in Git.'],1);
lab('kubernetes','code',1,['Rollback thật','A real rollback'],[
 ['Đưa cửa hàng lên kind hoặc minikube, có readiness probe và tắt êm.','Deploy the shop to kind or minikube with readiness probes and graceful shutdown.'],
 ['Bắn tải liên tục, ra bản mới, đếm request lỗi. Mục tiêu là 0.','Apply constant load, roll out a new version and count failed requests. Aim for 0.'],
 ['Ra một bản hỏng có đổi schema, rồi rollback.','Ship a broken version that also changes the schema, then roll back.']],
 ['Bản cũ chạy được với schema mới, nhờ expand – migrate – contract.','The old version works on the new schema, thanks to expand – migrate – contract.'],1);
lab('observability','code',1,['Một trace xuyên suốt','One trace end to end'],[
 ['Gắn OpenTelemetry cho mọi service, xem trong Jaeger hoặc Grafana Tempo.','Add OpenTelemetry to every service and view traces in Jaeger or Grafana Tempo.'],
 ['Mang <code>traceparent</code> qua outbox, Kafka và RabbitMQ.','Carry <code>traceparent</code> through the outbox, Kafka and RabbitMQ.'],
 ['Làm một dashboard và 3 báo động: tỷ lệ lỗi, tuổi outbox, DLQ.','Build one dashboard and 3 alerts: error rate, outbox age, DLQ.']],
 ['Nhờ bạn bè làm chậm một service bất kỳ. Bạn tìm ra nó trong 5 phút, không đọc code.','Have a friend slow a random service. You find it within 5 minutes without reading code.'],1);

/* Chặng 6 */
lab('method','paper',0,['Bản thiết kế đầu tiên','Your first design document'],[
 ['Chọn một hệ thống ở chỗ làm. Viết 2 trang theo 6 bước.','Pick a system from work. Write 2 pages following the six steps.'],
 ['Viết 2 ADR: bối cảnh, các phương án, quyết định, cái giá.','Write 2 ADRs: context, options, decision, consequences.'],
 ['Trình bày cho một đồng nghiệp trong 10 phút.','Present it to a colleague in 10 minutes.']],
 ['Họ hỏi “vì sao không làm đơn giản hơn?” và bạn trả lời được.','They ask “why not something simpler?” and you have an answer.']);
lab('tinyurl','code',1,['Rút gọn link','URL shortener'],[
 ['Viết API tạo link và chuyển hướng, có cache-aside.','Write the create and redirect APIs with cache-aside.'],
 ['Tạo ID ngắn không đụng nhau khi chạy 3 server.','Generate short IDs that never collide across 3 servers.'],
 ['Đếm lượt click mà không ghi database ở mỗi lần chuyển hướng.','Count clicks without a database write per redirect.']],
 ['Dùng k6 đo số request mỗi giây khi có và không có cache, rồi ghi lại chỗ nghẽn đầu tiên.','Use k6 to measure requests per second with and without the cache, and note the first bottleneck.']);
lab('facebook','code',1,['News feed mini','Mini news feed'],[
 ['Tạo 10.000 người dùng giả, vài người có rất nhiều người theo dõi.','Generate 10,000 fake users, a few with huge followings.'],
 ['Làm feed kiểu pull rồi kiểu push (sorted set trong Redis). Đo đọc và ghi.','Build a pull feed, then a push feed (Redis sorted sets). Measure reads and writes.'],
 ['Làm bản hybrid cho người nổi tiếng.','Build a hybrid for celebrities.']],
 ['Bạn tìm được ngưỡng người theo dõi mà push bắt đầu lỗ, trên máy của mình.','You find the follower count where push stops paying off on your machine.']);
lab('whatsapp','code',2,['Chat nhiều server','Multi-server chat'],[
 ['WebSocket trên 2 server. Người ở hai server khác nhau nhắn được cho nhau.','WebSockets on 2 servers. Users on different servers can talk.'],
 ['Số thứ tự cho từng cuộc trò chuyện, gửi bù khi kết nối lại.','A sequence number per conversation, with catch-up on reconnect.'],
 ['Dấu “đã nhận” và “đã đọc”.','Delivered and read receipts.']],
 ['Tắt mạng 30 giây rồi bật lại: đủ tin, đúng thứ tự, không trùng.','Drop the network for 30 seconds: every message arrives, in order, once.']);
lab('youtube','code',1,['Upload và chuyển mã video','Video upload and transcoding'],[
 ['Upload từng phần vào MinIO bằng presigned URL.','Upload in parts to MinIO with presigned URLs.'],
 ['Đưa việc chuyển mã vào queue. Worker dùng ffmpeg tạo HLS 3 độ phân giải.','Queue the transcoding. Workers use ffmpeg to produce HLS at 3 resolutions.'],
 ['Phát bằng hls.js và giảm tốc độ mạng trong DevTools.','Play it with hls.js and throttle the network in DevTools.']],
 ['Giết worker giữa chừng, việc vẫn hoàn tất. Mạng chậm thì video tự giảm chất lượng.','Kill a worker midway and the job still completes. On a slow network quality steps down.']);
lab('uber','code',2,['Ghép chuyến','Ride matching'],[
 ['Giả lập 1.000 tài xế gửi vị trí mỗi 4 giây vào Redis GEO.','Simulate 1,000 drivers sending positions every 4 seconds to Redis GEO.'],
 ['Tìm 5 tài xế gần nhất cho một khách.','Find the 5 nearest drivers for a rider.'],
 ['Cho 100 khách đặt cùng lúc ở một góc phố.','Have 100 riders book at once on one corner.']],
 ['Không tài xế nào nhận hai khách, kể cả khi service khởi động lại.','No driver ever gets two riders, even across a restart.']);
lab('amazon','code',1,['Flash sale','Flash sale'],[
 ['1.000 người tranh 10 món. Dùng k6 bắn cùng một giây.','1,000 buyers, 10 items. Fire them within one second using k6.'],
 ['Trừ kho nhanh trong Redis bằng Lua, ghi đơn xuống PostgreSQL qua queue.','Decrement stock in Redis with Lua, then persist orders to PostgreSQL through a queue.'],
 ['Người giữ hàng mà không trả tiền trong 5 phút thì nhả hàng ra.','Release items held unpaid for 5 minutes.']],
 ['Bán đúng 10, kể cả khi giết Redis giữa chừng. Nếu không đúng, tìm hiểu vì sao và sửa.','Exactly 10 sold, even if Redis is killed midway. If not, find out why and fix it.'],1);
lab('google','code',1,['Máy tìm kiếm nhỏ','A small search engine'],[
 ['Dựng inverted index cho vài nghìn bài viết, xếp hạng bằng BM25.','Build an inverted index over a few thousand articles, ranked with BM25.'],
 ['Chia index thành 4 shard, gọi song song rồi gộp kết quả.','Split the index into 4 shards, query in parallel and merge.'],
 ['Cho một shard chậm. Trả kết quả thiếu hay chờ?','Slow one shard. Return partial results or wait?']],
 ['Kết quả 4 shard gần giống bản một shard, và bạn giải thích được vì sao có thể lệch chút ít.','Results from 4 shards nearly match one shard, and you can explain the small differences.']);
lab('big-system','code',2,['Bài tốt nghiệp: phá cửa hàng của bạn','Graduation: break your own shop'],[
 ['Ghép các phần đã làm thành một hệ thống chạy bằng một lệnh.','Assemble what you built into one system that starts with one command.'],
 ['Tạo 10.000 đơn trong lúc tắt ngẫu nhiên Redis, Kafka, RabbitMQ và từng service.','Create 10,000 orders while randomly stopping Redis, Kafka, RabbitMQ and each service.'],
 ['Viết tài liệu thiết kế, các ADR và một bản postmortem cho sự cố nặng nhất.','Write the design document, the ADRs and a postmortem of the worst incident.']],
 ['Đối soát khớp 100%. Bạn nói được từng ô trong sơ đồ tồn tại vì yêu cầu nào.','Reconciliation matches 100%. You can say which requirement each box exists for.'],1);
