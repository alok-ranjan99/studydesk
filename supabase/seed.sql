-- StudyDesk seed content: run after schema.sql. Safe to re-run.

insert into tracks (slug, title, subtitle, image_url, sort)
values ('spark-mastery', 'Spark Mastery - 15 Day Plan', 'From fundamentals to internals, optimization and real projects.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=60', 1)
on conflict (slug) do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 1 - Spark fundamentals and setup', 1 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'What Spark is, why it exists, Spark vs Hadoop', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 1 - Spark fundamentals and setup' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Architecture: driver, executors, cluster manager', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 1 - Spark fundamentals and setup' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Set up local Spark or Databricks Community Edition (free)', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 1 - Spark fundamentals and setup' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Your first SparkSession and first job', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 1 - Spark fundamentals and setup' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Read a CSV/JSON file and run basic actions', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 1 - Spark fundamentals and setup' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 2 - RDDs and core concepts', 2 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Creating RDDs: parallelize and textFile', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 2 - RDDs and core concepts' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Transformations vs actions', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 2 - RDDs and core concepts' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Lazy evaluation and why it matters', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 2 - RDDs and core concepts' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Partitions and data distribution', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 2 - RDDs and core concepts' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Practice: map, filter, flatMap, reduceByKey', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 2 - RDDs and core concepts' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 3 - DataFrames I', 3 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Reading CSV, JSON and Parquet into DataFrames', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 3 - DataFrames I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Schemas and data types (schema inference vs explicit)', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 3 - DataFrames I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'select, filter, withColumn, drop, rename, cast', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 3 - DataFrames I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Handling nulls and basic cleaning', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 3 - DataFrames I' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 4 - DataFrames II and Spark SQL', 4 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Temp views and running SQL queries', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 4 - DataFrames II and Spark SQL' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Aggregations with groupBy and agg', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 4 - DataFrames II and Spark SQL' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Built-in functions: string, date, math', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 4 - DataFrames II and Spark SQL' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Intro to window functions', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 4 - DataFrames II and Spark SQL' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'UDFs and when to avoid them', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 4 - DataFrames II and Spark SQL' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 5 - Joins and aggregations', 5 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Inner, left, right, full, semi and anti joins', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 5 - Joins and aggregations' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Broadcast joins and when to use them', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 5 - Joins and aggregations' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Sort-merge vs shuffle-hash joins', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 5 - Joins and aggregations' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Deduplication strategies', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 5 - Joins and aggregations' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Practice: joining 2-3 datasets end to end', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 5 - Joins and aggregations' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 6 - Internals I: execution model', 6 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Jobs, stages and tasks', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 6 - Internals I: execution model' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'DAG and lineage', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 6 - Internals I: execution model' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Lazy evaluation deep dive', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 6 - Internals I: execution model' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Reading explain plans (physical and logical)', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 6 - Internals I: execution model' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 7 - Internals II: the engines inside', 7 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Catalyst optimizer: how queries get optimized', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 7 - Internals II: the engines inside' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Tungsten and whole-stage code generation', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 7 - Internals II: the engines inside' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Adaptive Query Execution (AQE) overview', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 7 - Internals II: the engines inside' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'How Spark handles fault tolerance', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 7 - Internals II: the engines inside' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 8 - Shuffles and partitioning', 8 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Narrow vs wide transformations', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 8 - Shuffles and partitioning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'What happens during a shuffle', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 8 - Shuffles and partitioning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'repartition vs coalesce', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 8 - Shuffles and partitioning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Tuning spark.sql.shuffle.partitions', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 8 - Shuffles and partitioning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Partition pruning on reads', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 8 - Shuffles and partitioning' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 9 - Performance tuning I', 9 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Caching and persist with storage levels', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 9 - Performance tuning I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Kryo serialization', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 9 - Performance tuning I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Data skew: spotting it and salting keys', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 9 - Performance tuning I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Broadcast variables and accumulators', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 9 - Performance tuning I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Common anti-patterns (collect, UDFs, small files)', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 9 - Performance tuning I' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 10 - Performance tuning II', 10 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Memory management: execution vs storage memory', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 10 - Performance tuning II' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Executor sizing: cores, memory, instances', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 10 - Performance tuning II' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Dynamic allocation', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 10 - Performance tuning II' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'AQE in practice: coalescing and skew joins', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 10 - Performance tuning II' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Reading the Spark UI to find bottlenecks', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 10 - Performance tuning II' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 11 - Structured Streaming I', 11 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Streaming as an unbounded table', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 11 - Structured Streaming I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Reading streams (files, Kafka concepts)', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 11 - Structured Streaming I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Output modes: append, update, complete', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 11 - Structured Streaming I' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Triggers and checkpointing', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 11 - Structured Streaming I' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 12 - Structured Streaming II and Delta Lake', 12 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Event-time windows and watermarks', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 12 - Structured Streaming II and Delta Lake' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Delta Lake: ACID, time travel, merge', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 12 - Structured Streaming II and Delta Lake' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Parquet/ORC best practices', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 12 - Structured Streaming II and Delta Lake' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Partitioning and bucketing tables', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 12 - Structured Streaming II and Delta Lake' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 13 - Project 1: batch ETL pipeline', 13 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Ingest raw CSV/JSON data', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 13 - Project 1: batch ETL pipeline' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Clean, deduplicate and transform', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 13 - Project 1: batch ETL pipeline' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Aggregate and write partitioned Parquet/Delta', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 13 - Project 1: batch ETL pipeline' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Explain the physical plan of your pipeline', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 13 - Project 1: batch ETL pipeline' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 14 - Project 2: streaming or analytics', 14 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Build a near-real-time pipeline or log analytics job', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 14 - Project 2: streaming or analytics' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Optional: a taste of MLlib on your data', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 14 - Project 2: streaming or analytics' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Document both projects with READMEs on GitHub', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 14 - Project 2: streaming or analytics' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Day 15 - Revision and interview prep', 15 from tracks where slug = 'spark-mastery'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Revisit your weakest topics from Days 1-12', '[]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 15 - Revision and interview prep' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Whiteboard the Spark architecture from memory', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 15 - Revision and interview prep' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Practice 20 common Spark interview questions', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 15 - Revision and interview prep' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Polish GitHub READMEs and plan your real projects', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'spark-mastery' and m.title = 'Day 15 - Revision and interview prep' on conflict do nothing;

insert into tracks (slug, title, subtitle, image_url, sort)
values ('ai-engineer-6-months', 'AI Engineer in 6 Months', 'The month-by-month roadmap from the reel, with free course links.', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=60', 2)
on conflict (slug) do nothing;

insert into modules (track_id, title, sort)
select id, 'Month 1 - Python and AI basics', 1 from tracks where slug = 'ai-engineer-6-months'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Python basics: variables, loops, functions, lists, dicts, tuples', '[{"label": "Kaggle Learn: Python", "url": "https://www.kaggle.com/learn/python"}]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 1 - Python and AI basics' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'OOP, file handling, exceptions, modules, APIs', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 1 - Python and AI basics' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'NumPy and Pandas', '[{"label": "Kaggle Learn: Pandas", "url": "https://www.kaggle.com/learn/pandas"}]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 1 - Python and AI basics' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Matplotlib and Seaborn for charts', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 1 - Python and AI basics' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Build 2-3 small Python projects', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 1 - Python and AI basics' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Month 2 - Math and data analysis', 2 from tracks where slug = 'ai-engineer-6-months'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Linear algebra: vectors, matrices, matrix operations', '[{"label": "3Blue1Brown: Essence of Linear Algebra", "url": "https://www.3blue1brown.com/topics/linear-algebra"}]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 2 - Math and data analysis' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Statistics: mean, median, std deviation, correlation', '[{"label": "Khan Academy: Statistics and Probability", "url": "https://www.khanacademy.org/math/statistics-probability"}]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 2 - Math and data analysis' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Probability: conditional probability and Bayes theorem', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 2 - Math and data analysis' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Clean and analyze a real CSV dataset with Pandas', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 2 - Math and data analysis' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Month 3 - Machine learning', 3 from tracks where slug = 'ai-engineer-6-months'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Supervised vs unsupervised vs reinforcement learning', '[{"label": "Kaggle: Intro to Machine Learning", "url": "https://www.kaggle.com/learn/intro-to-machine-learning"}]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 3 - Machine learning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Linear/logistic regression, decision trees, random forest, KNN, K-means', '[{"label": "Andrew Ng: Machine Learning Specialization (audit free)", "url": "https://www.coursera.org/specializations/machine-learning-introduction"}]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 3 - Machine learning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Scikit-learn: train/test split, accuracy, saving models', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 3 - Machine learning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Project: house price predictor or spam classifier', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 3 - Machine learning' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Month 4 - Deep learning', 4 from tracks where slug = 'ai-engineer-6-months'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Neural networks, activation functions, loss functions', '[{"label": "Kaggle: Intro to Deep Learning", "url": "https://www.kaggle.com/learn/intro-to-deep-learning"}]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 4 - Deep learning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Pick your framework: PyTorch or TensorFlow', '[{"label": "fast.ai: Practical Deep Learning", "url": "https://course.fast.ai/"}, {"label": "PyTorch Tutorials", "url": "https://pytorch.org/tutorials/"}]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 4 - Deep learning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'CNN for images, RNN/LSTM for text, Transformers', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 4 - Deep learning' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Project: image or text classifier', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 4 - Deep learning' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Month 5 - Generative AI and agents', 5 from tracks where slug = 'ai-engineer-6-months'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Prompt engineering and LLM concepts (tokens, context, embeddings)', '[{"label": "Hugging Face: LLM Course", "url": "https://huggingface.co/learn/llm-course"}]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 5 - Generative AI and agents' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'RAG: retrieve from your data, then ask the LLM', '[{"label": "DeepLearning.AI: short courses", "url": "https://www.deeplearning.ai/short-courses/"}]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 5 - Generative AI and agents' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'LangChain or LlamaIndex', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 5 - Generative AI and agents' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'AI agents: tools, memory, finishing tasks', '[{"label": "Hugging Face: Agents Course", "url": "https://huggingface.co/learn/agents-course"}]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 5 - Generative AI and agents' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Project: PDF chatbot', '[]'::jsonb, 5 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 5 - Generative AI and agents' on conflict do nothing;

insert into modules (track_id, title, sort)
select id, 'Month 6 - Portfolio and jobs', 6 from tracks where slug = 'ai-engineer-6-months'
on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Deploy 2-3 projects (Render, Vercel, Docker basics)', '[{"label": "Docker: Get Started", "url": "https://docs.docker.com/get-started/"}]'::jsonb, 1 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 6 - Portfolio and jobs' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'GitHub: clear READMEs, screenshots, clean code', '[]'::jsonb, 2 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 6 - Portfolio and jobs' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'LinkedIn: post your projects and what you learned', '[]'::jsonb, 3 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 6 - Portfolio and jobs' on conflict do nothing;
insert into topics (module_id, title, refs, sort) select m.id, 'Apply for roles; practice on LeetCode and HackerRank', '[]'::jsonb, 4 from modules m join tracks t on t.id = m.track_id where t.slug = 'ai-engineer-6-months' and m.title = 'Month 6 - Portfolio and jobs' on conflict do nothing;
