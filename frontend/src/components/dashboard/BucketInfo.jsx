const BucketInfo = ({ selectedBucket }) => {
  return (
    <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5">
      <p className="mb-1 text-sm text-slate-500">Bucket aktif</p>

      <h3 className="text-xl font-bold">
        {selectedBucket || "Belum ada bucket"}
      </h3>
    </section>
  );
};

export default BucketInfo;
