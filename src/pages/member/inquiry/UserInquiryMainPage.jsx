import { useEffect, useRef, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setSelectedCategory,
  setCurrentPage,
  fetchFaqs,
} from "@slices/faqSlice";

import Table from "@common/table/Table";
import { InfoModal } from "@common/Modal/Modal";
import Pagination from "@common/Pagination/Pagination";
import Select from "@common/Select/Select";

const UserInquiryMainPage = () => {
  const dispatch = useDispatch();

  const {
    faqList,
    categoryOptions,
    selectedCategory,
    currentPage,
    itemPerPage,
    loading,
    error,
  } = useSelector((state) => state.faq);

  const [selectedFaq, setSelectedFaq] = useState(null);
  const modalRef = useRef();

  //FAQ 전체 데이터 조회
  useEffect(() => {
    dispatch(fetchFaqs());
  }, [dispatch]);

  const filteredList = useMemo(() => {
    if (selectedCategory === "") return faqList;
    return faqList.filter(
      (item) => item.envVO?.envVarName === selectedCategory,
    );
  }, [faqList, selectedCategory]);

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemPerPage;
    return filteredList.slice(start, start + itemPerPage);
  }, [filteredList, currentPage, itemPerPage]);

  const openAnswerHandler = (row) => {
    setSelectedFaq(row);
    modalRef.current.showModal();
  };

  const columns = [
    { header: "번호", key: "id", render: (row) => row.rnum },
    {
      header: "문의 유형",
      key: "category",
      render: (row) => row.envVO?.envVarName,
    },
    {
      header: "질문",
      key: "question",
      render: (row) => (
        <div
          onClick={() => openAnswerHandler(row)}
          style={{ cursor: "pointer" }}
        >
          {row.title}
        </div>
      ),
    },
  ];

  if (loading) return <p>불러오는 중...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      <Select
        options={[
          { value: "", name: "전체" },
          ...categoryOptions.map((cat) => ({
            value: cat.envVarName,
            name: cat.envVarName,
          })),
        ]}
        value={selectedCategory}
        onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
      />

      <Table columns={columns} data={paginatedList} />

      <Pagination
        totalItems={filteredList.length}
        itemPerPage={itemPerPage}
        currentPage={currentPage}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />

      <InfoModal dialogRef={modalRef} title="답변">
        <p>{selectedFaq?.content}</p>
      </InfoModal>
    </>
  );
};

export default UserInquiryMainPage;
